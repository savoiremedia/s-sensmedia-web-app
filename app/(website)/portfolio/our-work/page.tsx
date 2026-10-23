import type { Metadata } from "next";
import { Suspense } from "react";
import { getProjects, getServicesWithCounts } from "@/lib/constant/portfolio";
import { cn } from "@/lib/utils";
import WorkGallery from "./_components/WorkGallery";

export const metadata: Metadata = {
  title: "Our Work - S-Sense Media",
  description:
    "Fourteen projects across twelve service lines, with the numbers each one moved - search, social, creative and build.",
};

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

export default function OurWork({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const total = getProjects().length;
  const services = getServicesWithCounts();

  return (
    <section className="py-14 md:px-10 md:py-20">
      <header>
        <h1 className="relative inline-block text-[clamp(2.1rem,5vw,3.5rem)] leading-[1.05] font-semibold tracking-tight text-balance">
          Clients and our work.
          <svg
            aria-hidden="true"
            viewBox="0 0 200 14"
            preserveAspectRatio="none"
            className="absolute -bottom-2 left-0 h-3 w-full text-primary"
          >
            <path
              d="M5 8.5C42 4 86 2.2 126 4.6c25 1.5 49 4.1 69 7"
              fill="none"
              stroke="currentColor"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <path
              d="M18 11.5C55 7.8 100 6.4 138 8.4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              opacity="0.5"
            />
          </svg>
        </h1>

        <p className="mt-6 max-w-[58ch] leading-relaxed text-muted-foreground">
          Every project below ran across one of our twelve service lines. Open
          one to read the problem, the approach, and the numbers that moved.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-t border-border pt-4 text-xs text-muted-foreground">
          <p className="tabular-nums">{total} projects</p>
          <p>Across {services.length} service lines</p>
        </div>
      </header>

      <div className="mt-8">
        <Suspense fallback={<GallerySkeleton />}>
          <WorkGallery searchParams={searchParams} />
        </Suspense>
      </div>
    </section>
  );
}

function GallerySkeleton() {
  const cells = [
    { id: "a", feature: true },
    { id: "b", feature: false },
    { id: "c", feature: false },
    { id: "d", feature: false },
    { id: "e", feature: false },
    { id: "f", feature: true },
    { id: "g", feature: false },
    { id: "h", feature: false },
  ];
  return (
    <div
      aria-hidden="true"
      className="animate-pulse motion-reduce:animate-none"
    >
      <div className="mb-6 flex justify-end">
        <div className="h-9 w-44 rounded-full bg-muted" />
      </div>
      <div className="grid grid-cols-2 auto-rows-48 gap-3 sm:auto-rows-56 md:gap-4 lg:grid-cols-4 lg:auto-rows-52">
        {cells.map((cell) => (
          <div
            key={cell.id}
            className={cn(
              "rounded-3xl bg-muted",
              cell.feature && "col-span-2 row-span-2",
            )}
          />
        ))}
      </div>
    </div>
  );
}
