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
    <section className="pb-14 md:px-10 md:pb-20">
      <BlogsHeader total={posts.length} latestDate={posts[0].date} />

      <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] lg:gap-14">
        <div className="min-w-0">
          <Suspense fallback={<BlogListSkeleton />}>
            <BlogList searchParams={searchParams} />
          </Suspense>
        </div>

        <aside className="min-w-0 lg:sticky lg:top-6 lg:self-start">
          {/* Sidebar as a navy journal card with light dot texture */}
          <div className="relative rounded-[2rem] bg-[#132B3F] p-6 shadow-xl shadow-[#132B3F]/25">
            <div
              aria-hidden="true"
              className="hero-dots hero-dots--light absolute inset-0 rounded-[2rem] opacity-40"
            />
            <div className="relative">
              <LatestPosts posts={latest} />
              <div className="mt-6 border-t-2 border-dashed border-[#FFF4DE]/25 pt-6">
                <Suspense fallback={<FilterSkeleton />}>
                  <BlogSidebar searchParams={searchParams} />
                </Suspense>
              </div>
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
      <div className="h-4 w-24 rounded-full bg-[#FFF4DE]/20" />
      <div className="mt-4 space-y-3">
        {[0, 1, 2, 3, 4].map((row) => (
          <div key={row} className="flex items-center gap-3">
            <div className="h-4 w-28 rounded-full bg-[#FFF4DE]/20" />
            <div className="h-px flex-1 bg-[#FFF4DE]/15" />
            <div className="h-4 w-5 rounded-full bg-[#FFF4DE]/20" />
          </div>
        ))}
      </div>
      <div className="mt-8 h-4 w-16 rounded-full bg-[#FFF4DE]/20" />
      <div className="mt-4 flex flex-wrap gap-2">
        {[0, 1, 2, 3, 4, 5].map((pill) => (
          <div key={pill} className="h-7 w-16 rounded-full bg-[#FFF4DE]/15" />
        ))}
      </div>
    </div>
  );
}
