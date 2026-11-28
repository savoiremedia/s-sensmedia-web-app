"use server";

import { and, eq, ne } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { blogs, blogTags, categories, media, tags } from "@/lib/db/schema";
import { sanitizePostHtml } from "@/lib/sanitize";
import { createServiceClient } from "@/lib/supabase/admin";
import { requireUser } from "./auth";
import { toBlockNoteBlocks } from "./blocks";
import {
  estimateReadTime,
  formSchemaBase,
  htmlHasText,
  type SavePostInput,
  slugify,
} from "./schema";

export type SaveResult =
  | { ok: true; id: string; slug: string }
  | { ok: false; error: string };

const MAX_IMAGE_BYTES = 2 * 1024 * 1024; // 2 MB — inline editor images only.
const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/avif"];
const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function revalidateBlog() {
  revalidatePath("/");
  revalidatePath("/blogs");
  // Every article page — a slug change has to invalidate the old URL *and*
  // publish the new one.
  revalidatePath("/blogs/[slug]", "page");
  revalidatePath("/sitemap.xml");
  revalidatePath("/admin/dashboard");
  revalidatePath("/admin/blog-management");
}

export async function savePost(input: SavePostInput): Promise<SaveResult> {
  const user = await requireUser();
  if (!user)
    return {
      ok: false,
      error:
        "Your session expired or could not be verified. Sign in again and retry.",
    };

  const parsed = formSchemaBase.safeParse({
    title: input.title,
    slug: input.slug,
    description: input.description,
    status: input.status,
    publishedAt: input.publishedAt,
    categoryName: input.categoryName,
    tags: input.tags,
    coverUrl: input.coverUrl,
    coverAlt: input.coverAlt,
    metaTitle: input.metaTitle,
    metaDescription: input.metaDescription,
  });
  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? "Invalid form",
    };
  }
  const data = parsed.data;

  if (!htmlHasText(input.bodyHtml)) {
    return {
      ok: false,
      error: "The post body is empty — write something first.",
    };
  }

  // Slug must be unique across posts (excluding the one being edited).
  const clash = await db
    .select({ id: blogs.id })
    .from(blogs)
    .where(
      and(
        eq(blogs.slug, data.slug),
        input.id ? ne(blogs.id, input.id) : undefined,
      ),
    )
    .limit(1);
  if (clash.length > 0) {
    return { ok: false, error: "That slug is already used by another post." };
  }

  const bodyHtml = sanitizePostHtml(input.bodyHtml);

  // Category: find or create by name.
  let categoryId: string | null = null;
  const categoryName = data.categoryName.trim();
  if (categoryName) {
    const catSlug = slugify(categoryName);
    const [existing] = await db
      .select({ id: categories.id })
      .from(categories)
      .where(eq(categories.slug, catSlug))
      .limit(1);
    if (existing) {
      categoryId = existing.id;
    } else {
      const [created] = await db
        .insert(categories)
        .values({ slug: catSlug, name: categoryName })
        .returning({ id: categories.id });
      categoryId = created?.id ?? null;
    }
  }

  const readTimeMin = estimateReadTime(bodyHtml);

  // publishedAt semantics: scheduled → the chosen future time; otherwise the
  // moment it went live (kept stable across edits of a live post).
  let publishedAt: Date | null = null;
  if (data.status === "scheduled") {
    publishedAt = new Date(data.publishedAt);
  } else if (data.status === "published") {
    if (input.id) {
      const [row] = await db
        .select({ publishedAt: blogs.publishedAt })
        .from(blogs)
        .where(eq(blogs.id, input.id))
        .limit(1);
      // Keep the original go-live time, unless it was a future schedule the
      // editor just published early — then "now" wins.
      const existing = row?.publishedAt;
      publishedAt =
        existing && existing.getTime() <= Date.now() ? existing : new Date();
    } else {
      publishedAt = new Date();
    }
  }

  // Cover: a hosted image URL. We reuse the existing media row when the URL
  // is unchanged (so editing a post doesn't pile up duplicate rows) and create
  // a new one when it changes.
  const coverUrl = data.coverUrl?.trim() ?? "";
  const coverAlt = data.coverAlt.slice(0, 160);
  let coverMediaId: string | null = null;
  if (coverUrl) {
    let reusableMediaId: string | null = null;
    if (input.id) {
      const [row] = await db
        .select({ id: blogs.coverMediaId, url: media.url })
        .from(blogs)
        .leftJoin(media, eq(blogs.coverMediaId, media.id))
        .where(eq(blogs.id, input.id))
        .limit(1);
      if (row?.id && row.url === coverUrl) reusableMediaId = row.id;
    }

    if (reusableMediaId) {
      if (coverAlt) {
        await db
          .update(media)
          .set({ alt: coverAlt })
          .where(eq(media.id, reusableMediaId));
      }
      coverMediaId = reusableMediaId;
    } else {
      const [mediaRow] = await db
        .insert(media)
        .values({ url: coverUrl, alt: coverAlt })
        .returning({ id: media.id });
      coverMediaId = mediaRow?.id ?? null;
    }
  }

  const values = {
    slug: data.slug,
    title: data.title,
    description: data.description,
    // Always store the current BlockNote block shape (lists are flat
    // `bulletListItem` blocks in 0.57) so the editor can reopen the post.
    body: toBlockNoteBlocks(input.body) as never,
    bodyHtml,
    coverMediaId,
    categoryId,
    status: data.status,
    readTimeMin,
    metaTitle: data.metaTitle || null,
    metaDescription: data.metaDescription || null,
    publishedAt,
  };
  let id: string;
  if (input.id) {
    const [updated] = await db
      .update(blogs)
      .set(values)
      .where(eq(blogs.id, input.id))
      .returning({ id: blogs.id, slug: blogs.slug });
    if (!updated) return { ok: false, error: "Post not found." };
    id = updated.id;
  } else {
    const [inserted] = await db
      .insert(blogs)
      .values(values)
      .returning({ id: blogs.id, slug: blogs.slug });
    if (!inserted) return { ok: false, error: "Could not create the post." };
    id = inserted.id;
  }

  // Tags: resolve each name to a row, then replace the post's links.
  const tagIds: string[] = [];
  for (const name of data.tags) {
    const tagSlug = slugify(name);
    if (!tagSlug) continue;
    const [existing] = await db
      .select({ id: tags.id })
      .from(tags)
      .where(eq(tags.slug, tagSlug))
      .limit(1);
    if (existing) {
      tagIds.push(existing.id);
    } else {
      const [created] = await db
        .insert(tags)
        .values({ slug: tagSlug, name })
        .returning({ id: tags.id });
      if (created) tagIds.push(created.id);
    }
  }
  await db.delete(blogTags).where(eq(blogTags.blogId, id));
  if (tagIds.length > 0) {
    await db
      .insert(blogTags)
      .values(tagIds.map((tagId) => ({ blogId: id, tagId })));
  }

  revalidateBlog();
  return { ok: true, id, slug: data.slug };
}

async function storeImage(
  file: File,
  folder: string,
): Promise<{ ok: true; url: string } | { ok: false; error: string }> {
  if (!file || file.size === 0) {
    return { ok: false, error: "Choose an image first." };
  }
  if (file.size > MAX_IMAGE_BYTES) {
    return { ok: false, error: "Images must be 2 MB or smaller." };
  }
  if (!IMAGE_TYPES.includes(file.type)) {
    return { ok: false, error: "Use a JPEG, PNG, WebP or AVIF image." };
  }

  const ext = file.type === "image/jpeg" ? "jpg" : file.type.split("/")[1];
  const path = `${folder}/${crypto.randomUUID()}.${ext}`;
  const supabase = createServiceClient();
  if (!supabase) {
    return {
      ok: false,
      error:
        "Image uploads are not configured on this deployment — add SUPABASE_SERVICE_ROLE_KEY to the Vercel environment variables.",
    };
  }

  const { error } = await supabase.storage
    .from("blog-media")
    .upload(path, file, { contentType: file.type, upsert: false });
  if (error) return { ok: false, error: `Upload failed: ${error.message}` };

  const {
    data: { publicUrl },
  } = supabase.storage.from("blog-media").getPublicUrl(path);
  return { ok: true, url: publicUrl };
}

/** Inline images pasted into the BlockNote editor. Returns the public URL. */
export async function uploadInlineImage(
  file: File,
): Promise<{ ok: true; url: string } | { ok: false; error: string }> {
  const user = await requireUser();
  if (!user)
    return {
      ok: false,
      error:
        "Your session expired or could not be verified. Sign in again and retry.",
    };
  return storeImage(file, "inline");
}

export type DeleteResult = { ok: true } | { ok: false; error: string };

export async function deletePost(formData: FormData): Promise<DeleteResult> {
  const user = await requireUser();
  // Signed out (or the session could not be verified) — report it instead of
  // failing with a 500.
  if (!user) {
    return {
      ok: false,
      error:
        "Your session expired or could not be verified. Sign in again and retry.",
    };
  }

  const id = String(formData.get("id") ?? "");
  if (!UUID_RE.test(id)) return { ok: false, error: "Invalid post id." };

  const [existing] = await db
    .select({ id: blogs.id })
    .from(blogs)
    .where(eq(blogs.id, id))
    .limit(1);
  if (!existing) return { ok: false, error: "Post not found." };

  // blog_tags cascade via FK onDelete. Cover media rows stay (orphans are OK
  // — they don't leak into public reads, only editors see them).
  await db.delete(blogs).where(eq(blogs.id, id));

  revalidateBlog();
  return { ok: true };
}
