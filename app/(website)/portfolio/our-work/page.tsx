import type { Metadata } from "next";
import { Suspense } from "react";
import HeroBackdrop from "@/components/HeroBackdrop";
import { getProjects, getServicesWithCounts } from "@/lib/constant/portfolio";
import { cn } from "@/lib/utils";
import WorkGallery from "./_components/WorkGallery";
import WorkSidebar from "./_components/WorkSidebar";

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
    <section className="pb-14 md:px-10 md:pb-20">
      <header className="relative isolate">
        <HeroBackdrop accent />
        <div className="grid gap-6 md:grid-cols-2 md:items-end md:gap-12">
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

          <p className="max-w-xl leading-relaxed text-muted-foreground">
            Every project below ran across one of our twelve service lines.
            Filter by service in the sidebar, or open a project to read the
            problem, the approach, and the numbers that moved.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-t border-border pt-4 text-xs text-muted-foreground">
          <p className="tabular-nums">{total} projects</p>
          <p>Across {services.length} service lines</p>
        </div>
      </header>

      <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] lg:gap-14">
        <div className="min-w-0">
          <Suspense fallback={<GallerySkeleton />}>
            <WorkGallery searchParams={searchParams} />
          </Suspense>
        </div>

        <aside className="min-w-0 lg:sticky lg:top-6 lg:self-start">
          <div className="rounded-4xl border border-border bg-muted/20 p-6">
            <Suspense fallback={<SidebarSkeleton />}>
              <WorkSidebar searchParams={searchParams} />
            </Suspense>
          </div>
        </aside>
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
      <div className="grid grid-cols-2 auto-rows-48 gap-3 sm:auto-rows-56 md:grid-cols-3 md:gap-4">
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

function SidebarSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="animate-pulse motion-reduce:animate-none"
    >
      <div className="h-4 w-28 rounded-full bg-muted" />
      <div className="mt-4 space-y-4">
        {[0, 1, 2].map((row) => (
          <div key={row} className="flex gap-4">
            <div className="aspect-4/3 w-[4.5rem] shrink-0 rounded-xl bg-muted" />
            <div className="min-w-0 flex-1 space-y-2 pt-1">
              <div className="h-3 w-24 rounded-full bg-muted" />
              <div className="h-4 w-2/3 rounded-full bg-muted" />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-8 border-t border-border pt-6">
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
      </div>
    </div>
  );
}
