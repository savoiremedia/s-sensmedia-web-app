import fs from "node:fs";

for (const line of fs.readFileSync(".env", "utf8").split(/\r?\n/)) {
  if (line.includes("=") && !line.startsWith("#")) {
    process.env[line.slice(0, line.indexOf("="))] = line.slice(
      line.indexOf("=") + 1,
    );
  }
}

async function main() {
  const { db } = await import("./lib/db");
  const { blogs, categories, tags, blogTags, media } = await import(
    "./lib/db/schema"
  );
  const { BLOG_POSTS } = await import("./lib/constant/blogs");
  const { eq } = await import("drizzle-orm");

  type BlogBlockLike = { type: string; text?: string; items?: string[] };

  function blocksToBn(blocks: unknown[]): unknown[] {
    // BlockNote 0.57 lists are a flat run of `bulletListItem` blocks.
    return (blocks as BlogBlockLike[]).flatMap((b) => {
      switch (b.type) {
        case "paragraph":
          return [
            {
              type: "paragraph",
              content: [{ type: "text", text: b.text ?? "" }],
            },
          ];
        case "heading":
          return [
            {
              type: "heading",
              level: 2,
              content: [{ type: "text", text: b.text ?? "" }],
            },
          ];
        case "list":
          return (b.items ?? []).map((item) => ({
            type: "bulletListItem",
            content: [{ type: "text", text: item }],
          }));
        default:
          return [{ type: "paragraph", content: [{ type: "text", text: "" }] }];
      }
    });
  }

  function blocksToHtml(blocks: unknown[]): string {
    const out: string[] = [];
    for (const b of blocks as BlogBlockLike[]) {
      if (b.type === "paragraph") out.push(`<p>${b.text}</p>`);
      else if (b.type === "heading") out.push(`<h2>${b.text}</h2>`);
      else if (b.type === "list")
        out.push(
          `<ul>${(b.items ?? []).map((i) => `<li>${i}</li>`).join("")}</ul>`,
        );
    }
    return out.join("\n");
  }

  function slugify(value: string): string {
    return value
      .toLowerCase()
      .replace(/&/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }

  function parseReadTime(value: string): number {
    const n = Number.parseInt((value ?? "").replace(/[^0-9]/g, ""), 10);
    return Number.isFinite(n) && n > 0 ? n : 1;
  }

  console.log(`Seeding ${BLOG_POSTS.length} posts…`);

  for (const post of BLOG_POSTS) {
    // Reuse the media row when the cover URL is unchanged.
    let [cover] = await db
      .select({ id: media.id })
      .from(media)
      .where(eq(media.url, post.cover.src))
      .limit(1);
    if (!cover) {
      const [created] = await db
        .insert(media)
        .values({ url: post.cover.src, alt: post.cover.alt })
        .returning({ id: media.id });
      cover = created;
    }

    const catSlug = slugify(post.category);
    let [cat] = await db
      .select({ id: categories.id })
      .from(categories)
      .where(eq(categories.slug, catSlug))
      .limit(1);
    if (!cat) {
      const [created] = await db
        .insert(categories)
        .values({ slug: catSlug, name: post.category })
        .returning({ id: categories.id });
      cat = created;
    }

    const body = blocksToBn(post.body);
    const bodyHtml = blocksToHtml(post.body);
    const shared = {
      title: post.title,
      description: post.description,
      body: body as never,
      bodyHtml,
      coverMediaId: cover?.id ?? null,
      categoryId: cat?.id ?? null,
      status: "published" as const,
      source: "manual" as const,
      readTimeMin: parseReadTime(post.readTime),
      authorName: "S-Sense Media",
      metaTitle: post.title,
      metaDescription: post.description,
      publishedAt: new Date(post.date),
    };

    // Upsert by slug so re-running the seed refreshes existing rows instead
    // of duplicating them.
    const [existing] = await db
      .select({ id: blogs.id })
      .from(blogs)
      .where(eq(blogs.slug, post.slug))
      .limit(1);

    let blogId = existing?.id;
    if (blogId) {
      await db.update(blogs).set(shared).where(eq(blogs.id, blogId));
    } else {
      const [inserted] = await db
        .insert(blogs)
        .values({ slug: post.slug, ...shared })
        .returning({ id: blogs.id });
      blogId = inserted?.id;
    }

    if (blogId) {
      for (const tag of post.tags) {
        const tagSlug = slugify(tag);
        let [t] = await db
          .select({ id: tags.id })
          .from(tags)
          .where(eq(tags.slug, tagSlug))
          .limit(1);
        if (!t) {
          const [created] = await db
            .insert(tags)
            .values({ slug: tagSlug, name: tag })
            .returning({ id: tags.id });
          t = created;
        }
        if (t) {
          await db
            .insert(blogTags)
            .values({ blogId, tagId: t.id })
            .onConflictDoNothing({ target: [blogTags.blogId, blogTags.tagId] });
        }
      }
    }

    console.log(`OK ${post.slug} -> blogId=${blogId ?? "n/a"}`);
  }

  console.log("SEED DONE");
  process.exit(0);
}

main().catch((e) => {
  console.error("SEED FAIL:", e);
  process.exit(1);
});
