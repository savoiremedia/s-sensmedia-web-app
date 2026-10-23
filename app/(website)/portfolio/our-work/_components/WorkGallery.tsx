import Image from "next/image";
import Link from "next/link";
import { firstSearchParam } from "@/lib/constant/blogs";
import {
  getProjects,
  getServiceBySlug,
  getServicesWithCounts,
  type Project,
} from "@/lib/constant/portfolio";
import { cn } from "@/lib/utils";
import ServiceSelect from "./ServiceSelect";

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

const FEATURE_EVERY = 5;

export default async function WorkGallery({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const query = await searchParams;
  const service = firstSearchParam(query.service);
  const projects = getProjects(service);
  const services = getServicesWithCounts();
  const total = getProjects().length;
  const activeService = service ? getServiceBySlug(service) : undefined;

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center gap-3">
        {service ? (
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            Showing {projects.length}{" "}
            {projects.length === 1 ? "project" : "projects"} in
            <Link
              href="/portfolio/our-work"
              aria-label="Clear service filter"
              className="inline-flex items-center gap-1.5 rounded-full border border-foreground bg-foreground px-3 py-1 text-xs font-medium text-background"
            >
              {activeService?.name ?? service}
              <span aria-hidden="true" className="text-[0.9rem] leading-none">
                ×
              </span>
            </Link>
          </p>
        ) : null}
        <span className="ml-auto">
          <ServiceSelect services={services} total={total} active={service} />
        </span>
      </div>

      {projects.length === 0 ? (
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
            className="mt-6 inline-flex h-8 items-center justify-center rounded-4xl border border-border bg-background px-4 text-sm font-medium transition-colors hover:border-foreground hover:text-foreground"
          >
            Show all work
          </Link>
        </div>
      ) : (
        <ul className="grid grid-cols-2 auto-rows-48 gap-3 sm:auto-rows-56 md:gap-4 lg:grid-cols-4 lg:auto-rows-52">
          {projects.map((project, index) => (
            <WorkTile
              key={project.slug}
              project={project}
              feature={index % FEATURE_EVERY === 0}
            />
          ))}
        </ul>
      )}
    </div>
  );
}

function WorkTile({
  project,
  feature,
}: {
  project: Project;
  feature: boolean;
}) {
  return (
    <li className={cn(feature && "col-span-2 row-span-2")}>
      <Link
        href={`/portfolio/case-studies/${project.slug}`}
        className="group relative block h-full w-full overflow-hidden rounded-3xl bg-muted outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        <Image
          src={project.cover.src}
          alt=""
          fill
          sizes={
            feature
              ? "(min-width: 1024px) 50vw, 100vw"
              : "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 50vw"
          }
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
        />
        {/* Caption card - plain photo at rest, content arrives on hover or
            focus. Below lg there is no hover, so the card stays put. */}
        <span
          className={cn(
            "absolute inset-x-3 bottom-3 block rounded-2xl bg-background p-4 transition duration-300 ease-out lg:translate-y-2 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:group-focus-within:translate-y-0 lg:group-focus-within:opacity-100 motion-reduce:transition-none",
            feature && "p-5",
          )}
        >
          <span className="block text-[0.65rem] font-semibold text-primary uppercase">
            {project.client}
          </span>
          <span
            className={cn(
              "mt-1 block font-medium tracking-tight text-foreground text-balance",
              feature
                ? "text-base leading-snug md:text-lg"
                : "line-clamp-2 text-sm leading-snug",
            )}
          >
            {project.title}
          </span>
          {feature ? (
            <span className="mt-4 flex flex-wrap gap-x-8 gap-y-2">
              {project.stats.map((stat) => (
                <span key={stat.label} className="block">
                  <span className="block text-lg font-semibold tabular-nums tracking-tight text-foreground md:text-xl">
                    {stat.value}
                  </span>
                  <span className="mt-0.5 block text-xs text-muted-foreground">
                    {stat.label}
                  </span>
                </span>
              ))}
            </span>
          ) : null}
        </span>
      </Link>
    </li>
  );
}
