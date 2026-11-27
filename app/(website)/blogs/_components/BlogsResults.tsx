import { connection } from "next/server";
import { getPublicBlogData } from "@/lib/blogs/public";
import BlogList from "./BlogList";
import BlogsHeader from "./BlogsHeader";

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

/**
 * The live half of the blog index. It runs behind the page's <Suspense>
 * boundary so the route can prerender its shell and stream published posts in
 * (a scheduled post goes live the moment its time passes).
 */
export default async function BlogsResults({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  await connection();

  const { posts, categories, tags } = await getPublicBlogData();
  const query = await searchParams;

  return (
    <>
      <BlogsHeader total={posts.length} latestDate={posts[0]?.date} />

      <div className="mt-12 lg:mt-16">
        <BlogList
          posts={posts}
          categories={categories}
          tags={tags}
          query={query}
        />
      </div>
    </>
  );
}
