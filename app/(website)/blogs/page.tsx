import type { Metadata } from "next";
import { Suspense } from "react";
import { getBlogPosts, getLatestPosts } from "@/lib/constant/blogs";
import BlogList from "./_components/BlogList";
import BlogSidebar from "./_components/BlogSidebar";
import BlogsHeader from "./_components/BlogsHeader";
import LatestPosts from "./_components/LatestPosts";

export const metadata: Metadata = {
  title: "Blog - S-Sense Media",
  description:
    "Notes on search, social and creative from the S-Sense Media team - what we're learning on live accounts, written while it's still useful.",
};

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

export default function Blogs({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const posts = getBlogPosts();
  const latest = getLatestPosts(3);

  return (
    <section className="py-14 md:px-10 md:py-20">
      <BlogsHeader total={posts.length} latestDate={posts[0].date} />

      <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] lg:gap-14">
        <div className="min-w-0">
          <Suspense fallback={<BlogListSkeleton />}>
            <BlogList searchParams={searchParams} />
          </Suspense>
        </div>

        <aside className="min-w-0 lg:sticky lg:top-6 lg:self-start">
          <div className="rounded-4xl border border-border bg-muted/20 p-6">
            <LatestPosts posts={latest} />
            <div className="mt-6 border-t border-border pt-6">
              <Suspense fallback={<FilterSkeleton />}>
                <BlogSidebar searchParams={searchParams} />
              </Suspense>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

function BlogListSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="animate-pulse motion-reduce:animate-none"
    >
      <div className="aspect-16/10 w-full rounded-4xl bg-muted sm:aspect-video" />
      <div className="mt-6 h-3 w-32 rounded-full bg-muted" />
      <div className="mt-4 h-8 w-3/4 rounded-full bg-muted" />
      <div className="mt-3 h-4 w-full max-w-[58ch] rounded-full bg-muted" />
      <div className="mt-12 space-y-6 border-t border-border pt-6">
        {[0, 1, 2].map((row) => (
          <div key={row} className="flex gap-6">
            <div className="aspect-4/3 w-36 shrink-0 rounded-2xl bg-muted" />
            <div className="min-w-0 flex-1 space-y-3 pt-1">
              <div className="h-3 w-24 rounded-full bg-muted" />
              <div className="h-5 w-2/3 rounded-full bg-muted" />
              <div className="h-4 w-full max-w-[52ch] rounded-full bg-muted" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function FilterSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="animate-pulse motion-reduce:animate-none"
    >
      <div className="h-4 w-24 rounded-full bg-muted" />
      <div className="mt-4 space-y-3">
        {[0, 1, 2, 3, 4].map((row) => (
          <div key={row} className="flex items-center gap-3">
            <div className="h-4 w-28 rounded-full bg-muted" />
            <div className="h-px flex-1 bg-border" />
            <div className="h-4 w-5 rounded-full bg-muted" />
          </div>
        ))}
      </div>
      <div className="mt-8 h-4 w-16 rounded-full bg-muted" />
      <div className="mt-4 flex flex-wrap gap-2">
        {[0, 1, 2, 3, 4, 5].map((pill) => (
          <div key={pill} className="h-7 w-16 rounded-full bg-muted" />
        ))}
      </div>
    </div>
  );
}
