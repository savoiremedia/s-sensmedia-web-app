import { X } from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { firstSearchParam } from "@/lib/constant/blogs";
import {
  getProjects,
  getServiceBySlug,
  type Project,
} from "@/lib/constant/portfolio";
import { cn } from "@/lib/utils";
import WorkGalleryGrid from "./WorkGalleryGrid";
import type { GalleryProject } from "./WorkTile";

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

/** Trim the project down to the fields the gallery cards render. */
function toGalleryProject(project: Project): GalleryProject {
  return {
    slug: project.slug,
    title: project.title,
    client: project.client,
    cover: project.cover,
    stats: project.stats,
  };
}

export default async function WorkGallery({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const query = await searchParams;
  const service = firstSearchParam(query.service);
  const projects = getProjects(service);
  const galleryProjects = projects.map(toGalleryProject);
  const activeService = service ? getServiceBySlug(service) : undefined;

  if (projects.length === 0) {
    return (
      <div>
        <FilterBar
          count={0}
          label={activeService?.name ?? service}
          clearHref="/portfolio/our-work"
        />
        <div className="rounded-4xl border border-dashed border-border px-6 py-14 text-center">
          <p className="text-lg font-medium tracking-tight">
            No projects here yet.
          </p>
          <p className="mx-auto mt-2 max-w-[42ch] text-sm leading-relaxed text-muted-foreground">
            We haven't published work for this service line yet. Pick another
            service, or clear the filter to see everything.
          </p>
          <Link
            href="/portfolio/our-work"
            className={cn(
              buttonVariants({ variant: "outline", size: "sm" }),
              "mt-6",
            )}
          >
            Show all work
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <FilterBar
        count={projects.length}
        label={activeService?.name ?? service}
        clearHref="/portfolio/our-work"
      />

      <WorkGalleryGrid projects={galleryProjects} />
    </div>
  );
}

function FilterBar({
  count,
  label,
  clearHref,
}: {
  count: number;
  label?: string;
  clearHref: string;
}) {
  if (!label) return null;

  return (
    <div className="mb-8 flex flex-wrap items-center gap-x-3 gap-y-2">
      <p className="text-sm text-muted-foreground">
        Showing{" "}
        <span className="font-medium tabular-nums text-foreground">
          {count}
        </span>{" "}
        {count === 1 ? "project" : "projects"} in
      </p>
      <Link
        href={clearHref}
        aria-label="Clear service filter"
        className="inline-flex items-center gap-1.5 rounded-full border border-foreground bg-foreground px-3 py-1 text-xs font-medium text-background"
      >
        {label}
        <X aria-hidden="true" className="size-3.5" />
      </Link>
    </div>
  );
}
