import "server-only";

import { and, desc, eq, inArray, lte, or } from "drizzle-orm";
import { db } from "@/lib/db";
import { blogs, blogTags, categories, media, tags } from "@/lib/db/schema";

/** A post that is publicly visible: live, or scheduled and already due. */
export type PublicBlogPost = {
  id: string;
  slug: string;
  title: string;
  description: string;
  /** ISO timestamp used for sorting and display. */
  date: string;
  readTime: string;
  category: string;
  categorySlug: string;
  tags: string[];
  tagSlugs: string[];
  cover: { src: string; alt: string };
  bodyHtml: string;
};

export type PublicTaxonomy = {
  name: string;
  slug: string;
  count: number;
};

export type PublicBlogData = {
  posts: PublicBlogPost[];
  categories: PublicTaxonomy[];
  tags: PublicTaxonomy[];
};

/** `status = published` OR (`scheduled` and the scheduled time has passed). */
function visiblePosts() {
  const now = new Date();
  return or(
    eq(blogs.status, "published"),
    and(eq(blogs.status, "scheduled"), lte(blogs.publishedAt, now)),
  );
}

async function loadTagsForPosts(postIds: string[]) {
  if (postIds.length === 0)
    return new Map<string, { name: string; slug: string }[]>();

  const rows = await db
    .select({
      blogId: blogTags.blogId,
      name: tags.name,
      slug: tags.slug,
    })
    .from(blogTags)
    .innerJoin(tags, eq(blogTags.tagId, tags.id))
    .where(inArray(blogTags.blogId, postIds))
    .orderBy(tags.name);

  const byPost = new Map<string, { name: string; slug: string }[]>();
  for (const row of rows) {
    const list = byPost.get(row.blogId) ?? [];
    list.push({ name: row.name, slug: row.slug });
    byPost.set(row.blogId, list);
  }
  return byPost;
}

/**
 * Every publicly visible post, newest first, plus the category/tag taxonomy
 * with counts (used by the filter dropdowns).
 */
export async function getPublicBlogData(): Promise<PublicBlogData> {
  const rows = await db
    .select({
      id: blogs.id,
      slug: blogs.slug,
      title: blogs.title,
      description: blogs.description,
      publishedAt: blogs.publishedAt,
      readTimeMin: blogs.readTimeMin,
      bodyHtml: blogs.bodyHtml,
      categoryName: categories.name,
      categorySlug: categories.slug,
      coverUrl: media.url,
      coverAlt: media.alt,
    })
    .from(blogs)
    .leftJoin(categories, eq(blogs.categoryId, categories.id))
    .leftJoin(media, eq(blogs.coverMediaId, media.id))
    .where(visiblePosts())
    .orderBy(desc(blogs.publishedAt), desc(blogs.createdAt));

  const tagsByPost = await loadTagsForPosts(rows.map((row) => row.id));

  const posts: PublicBlogPost[] = rows.map((row) => {
    const postTags = tagsByPost.get(row.id) ?? [];
    return {
      id: row.id,
      slug: row.slug,
      title: row.title,
      description: row.description,
      date: (row.publishedAt ?? new Date(0)).toISOString(),
      readTime: `${row.readTimeMin} min read`,
      category: row.categoryName ?? "Uncategorised",
      categorySlug: row.categorySlug ?? "uncategorised",
      tags: postTags.map((tag) => tag.name),
      tagSlugs: postTags.map((tag) => tag.slug),
      cover: {
        src: row.coverUrl ?? "",
        alt: row.coverAlt ?? "",
      },
      bodyHtml: row.bodyHtml,
    };
  });

  const categoryCounts = new Map<string, PublicTaxonomy>();
  for (const post of posts) {
    const existing = categoryCounts.get(post.categorySlug);
    if (existing) existing.count += 1;
    else
      categoryCounts.set(post.categorySlug, {
        name: post.category,
        slug: post.categorySlug,
        count: 1,
      });
  }

  const tagCounts = new Map<string, PublicTaxonomy>();
  for (const row of rows) {
    const postTags = tagsByPost.get(row.id) ?? [];
    for (const tag of postTags) {
      const existing = tagCounts.get(tag.slug);
      if (existing) existing.count += 1;
      else
        tagCounts.set(tag.slug, { name: tag.name, slug: tag.slug, count: 1 });
    }
  }

  return {
    posts,
    categories: [...categoryCounts.values()].sort((a, b) =>
      a.name.localeCompare(b.name),
    ),
    tags: [...tagCounts.values()].sort((a, b) => a.name.localeCompare(b.name)),
  };
}

/** A single publicly visible post, with its tags. */
export async function getPublicBlogPost(
  slug: string,
): Promise<PublicBlogPost | undefined> {
  const [row] = await db
    .select({
      id: blogs.id,
      slug: blogs.slug,
      title: blogs.title,
      description: blogs.description,
      publishedAt: blogs.publishedAt,
      readTimeMin: blogs.readTimeMin,
      bodyHtml: blogs.bodyHtml,
      categoryName: categories.name,
      categorySlug: categories.slug,
      coverUrl: media.url,
      coverAlt: media.alt,
    })
    .from(blogs)
    .leftJoin(categories, eq(blogs.categoryId, categories.id))
    .leftJoin(media, eq(blogs.coverMediaId, media.id))
    .where(and(eq(blogs.slug, slug), visiblePosts()))
    .limit(1);

  if (!row) return undefined;

  const tagsByPost = await loadTagsForPosts([row.id]);
  const postTags = tagsByPost.get(row.id) ?? [];

  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    description: row.description,
    date: (row.publishedAt ?? new Date(0)).toISOString(),
    readTime: `${row.readTimeMin} min read`,
    category: row.categoryName ?? "Uncategorised",
    categorySlug: row.categorySlug ?? "uncategorised",
    tags: postTags.map((tag) => tag.name),
    tagSlugs: postTags.map((tag) => tag.slug),
    cover: { src: row.coverUrl ?? "", alt: row.coverAlt ?? "" },
    bodyHtml: row.bodyHtml,
  };
}

/** Same category first, then the rest — never the post itself. */
export function getRelatedPublicPosts(
  post: PublicBlogPost,
  all: PublicBlogPost[],
  count = 3,
): PublicBlogPost[] {
  const others = all.filter((candidate) => candidate.slug !== post.slug);
  const sameCategory = others.filter(
    (candidate) => candidate.categorySlug === post.categorySlug,
  );
  const rest = others.filter(
    (candidate) => candidate.categorySlug !== post.categorySlug,
  );
  return [...sameCategory, ...rest].slice(0, count);
}
