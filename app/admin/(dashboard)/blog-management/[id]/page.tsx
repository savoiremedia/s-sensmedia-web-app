import { eq } from "drizzle-orm";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { db } from "@/lib/db";
import { blogs, blogTags, categories, media, tags } from "@/lib/db/schema";
import PostForm, { type InitialPost } from "../_components/PostForm";

export const metadata: Metadata = {
  title: "Edit post — S-Sense Media",
  robots: { index: false, follow: false },
};

const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * Reads the post + taxonomy from DB on every request — can't be part of the
 * static shell, so this segment blocks on the server.
 */
export const instant = false;

type Params = Promise<{ id: string }>;

export default async function EditPostPage({ params }: { params: Params }) {
  await connection();
  const { id } = await params;
  if (!UUID_RE.test(id)) notFound();

  const [post] = await db
    .select({
      id: blogs.id,
      slug: blogs.slug,
      title: blogs.title,
      description: blogs.description,
      body: blogs.body,
      bodyHtml: blogs.bodyHtml,
      status: blogs.status,
      publishedAt: blogs.publishedAt,
      metaTitle: blogs.metaTitle,
      metaDescription: blogs.metaDescription,
      categoryName: categories.name,
      coverUrl: media.url,
      coverAlt: media.alt,
    })
    .from(blogs)
    .leftJoin(categories, eq(blogs.categoryId, categories.id))
    .leftJoin(media, eq(blogs.coverMediaId, media.id))
    .where(eq(blogs.id, id))
    .limit(1);

  if (!post) notFound();

  const tagRows = await db
    .select({ name: tags.name })
    .from(blogTags)
    .innerJoin(tags, eq(blogTags.tagId, tags.id))
    .where(eq(blogTags.blogId, id));

  const initial: InitialPost = {
    id: post.id,
    slug: post.slug,
    title: post.title,
    description: post.description,
    status: post.status,
    publishedAt: post.publishedAt?.toISOString() ?? null,
    categoryName: post.categoryName,
    tags: tagRows.map((row) => row.name),
    coverUrl: post.coverUrl,
    coverAlt: post.coverAlt,
    metaTitle: post.metaTitle,
    metaDescription: post.metaDescription,
    bodyHtml: post.bodyHtml,
  };

  const categoryOptions = (
    await db
      .select({ name: categories.name })
      .from(categories)
      .orderBy(categories.name)
  ).map((row) => row.name);

  const tagOptions = (
    await db.select({ name: tags.name }).from(tags).orderBy(tags.name)
  ).map((row) => row.name);

  return (
    <div className="grid gap-7">
      <div>
        <p className="text-xs font-bold tracking-[0.2em] text-[#FF8A5C] uppercase">
          Blog management
        </p>
        <h1 className="mt-2 text-[clamp(1.9rem,4vw,2.75rem)] leading-none font-black tracking-tight text-[#132B3F]">
          Edit post
        </h1>
      </div>

      <PostForm
        initial={initial}
        initialBody={post.body}
        categoryOptions={categoryOptions}
        tagOptions={tagOptions}
      />
    </div>
  );
}
