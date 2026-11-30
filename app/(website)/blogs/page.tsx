import type { Metadata } from "next";
import { Suspense } from "react";
import BlogsResults from "./_components/BlogsResults";
import { openGraphPage, twitterPage } from "../_lib/meta";

export const metadata: Metadata = {
  title: "Blog - S-Sense Media",
  description:
    "Notes on search, social and creative from the S-Sense Media team - what we're learning on live accounts, written while it's still useful.",
  openGraph: openGraphPage({
    title: "Blog - S-Sense Media",
    description:
      "Notes on search, social and creative from the S-Sense Media team - what we're learning on live accounts, written while it's still useful.",
    url: "/blogs",
    type: "website",
  }),
  twitter: twitterPage({
    title: "Blog - S-Sense Media",
    description:
      "Notes on search, social and creative from the S-Sense Media team - what we're learning on live accounts, written while it's still useful.",
  }),
};

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

export default function Blogs({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  return (
    <section className="pb-14 md:px-10 md:pb-20">
      <Suspense fallback={<BlogsSkeleton />}>
        <BlogsResults searchParams={searchParams} />
      </Suspense>
    </section>
  );
}

function BlogsSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="animate-pulse motion-reduce:animate-none"
    >
      <div className="relative overflow-hidden rounded-2xl bg-[#132B3F] px-6 py-14 md:px-10 md:py-20">
        <div className="h-7 w-44 rounded-full bg-[#FFF4DE]/20" />
        <div className="mt-6 h-12 w-3/4 rounded-2xl bg-[#FFF4DE]/15" />
        <div className="mt-4 h-4 w-1/2 rounded-full bg-[#FFF4DE]/10" />
        <div className="mt-8 flex flex-wrap gap-3">
          <div className="h-8 w-28 rounded-full bg-[#FF8A5C]/40" />
          <div className="h-8 w-40 rounded-full bg-[#FFF4DE]/15" />
        </div>
      </div>

      <div className="mt-12 space-y-20 lg:mt-16">
        {[0, 1].map((group) => (
          <div key={group}>
            <div className="flex items-center gap-4 lg:gap-6">
              <div className="h-14 w-72 rounded-2xl bg-muted" />
              <div className="h-6 w-12 rounded-full bg-muted" />
            </div>
            <div className="mt-8 flex flex-wrap gap-6 lg:mt-10 lg:gap-16">
              <div className="aspect-4/3 w-full rounded-[2rem] bg-muted md:w-[calc(50%-0.75rem)] lg:w-[calc(50%-2rem)]" />
              <div className="hidden aspect-4/3 w-full rounded-[2rem] bg-muted/60 md:block md:w-[calc(50%-0.75rem)] lg:w-[calc(50%-2rem)]" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
