import { asc } from "drizzle-orm";
import type { Metadata } from "next";
import { connection } from "next/server";
import { db } from "@/lib/db";
import { categories, tags } from "@/lib/db/schema";
import PostForm from "../_components/PostForm";

export const metadata: Metadata = {
  title: "New post — S-Sense Media",
  robots: { index: false, follow: false },
};

/**
 * Reads category + tag vocabulary from DB on every request — can't be part of
 * the static shell, so this segment blocks on the server.
 */
export const instant = false;

export default async function NewPostPage() {
  // Live category + tag vocabulary — never prerendered.
  await connection();

  const [categoryRows, tagRows] = await Promise.all([
    db
      .select({ name: categories.name })
      .from(categories)
      .orderBy(asc(categories.name)),
    db.select({ name: tags.name }).from(tags).orderBy(asc(tags.name)),
  ]);

  return (
    <div className="grid gap-7">
      <div>
        <p className="text-xs font-bold tracking-[0.2em] text-[#FF8A5C] uppercase">
          Blog management
        </p>
        <h1 className="mt-2 text-[clamp(1.9rem,4vw,2.75rem)] leading-none font-black tracking-tight text-[#132B3F]">
          New post
        </h1>
      </div>

      <PostForm
        categoryOptions={categoryRows.map((row) => row.name)}
        tagOptions={tagRows.map((row) => row.name)}
      />
    </div>
  );
}
