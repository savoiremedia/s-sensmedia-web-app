import { and, eq, lte } from "drizzle-orm";
import { db } from "@/lib/db";
import { blogs } from "@/lib/db/schema";

/**
 * Flips every post whose scheduled time has passed from `scheduled` to
 * `published` and returns the affected slugs.
 *
 * `published_at` is deliberately left untouched, so the public date and the
 * ordering do not move when the post goes live. The `WHERE` clause re-evaluates
 * atomically inside the single UPDATE, so an editor who unpublishes a post at
 * the same instant cannot be clobbered back to `published`.
 *
 * Never throws: a database hiccup must not break a page render.
 */
export async function promoteDueScheduledPosts(): Promise<string[]> {
  try {
    const rows = await db
      .update(blogs)
      .set({ status: "published" })
      .where(
        and(eq(blogs.status, "scheduled"), lte(blogs.publishedAt, new Date())),
      )
      .returning({ slug: blogs.slug });
    return rows.map((row) => row.slug);
  } catch {
    return [];
  }
}
