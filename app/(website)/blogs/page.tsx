import type { Metadata } from "next";
import { Suspense } from "react";
import { getBlogPosts } from "@/lib/constant/blogs";
import BlogList from "./_components/BlogList";
import BlogsHeader from "./_components/BlogsHeader";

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

  return (
    <section className="pb-14 md:px-10 md:pb-20">
      <BlogsHeader total={posts.length} latestDate={posts[0].date} />

      <div className="mt-12 lg:mt-16">
        <Suspense fallback={<BlogListSkeleton />}>
          <BlogList searchParams={searchParams} />
        </Suspense>
      </div>
    </section>
  );
}

function BlogListSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="animate-pulse space-y-20 motion-reduce:animate-none"
    >
      {[0, 1].map((group) => (
        <div key={group}>
          <div className="flex items-center gap-4 lg:gap-6">
            <div className="h-14 w-72 rounded-2xl bg-muted" />
            <div className="h-6 w-12 rounded-full bg-muted" />
          </div>
          <div className="mt-8 flex flex-wrap gap-6 lg:mt-10 lg:gap-16">
            <div className="w-full aspect-4/3 rounded-[2rem] bg-muted md:w-[calc(50%-0.75rem)] lg:w-[calc(50%-2rem)]" />
            <div className="hidden w-full aspect-4/3 rounded-[2rem] bg-muted/60 md:block md:w-[calc(50%-0.75rem)] lg:w-[calc(50%-2rem)]" />
          </div>
        </div>
      ))}
    </div>
  );
}
