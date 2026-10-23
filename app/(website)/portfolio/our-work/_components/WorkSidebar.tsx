import Image from "next/image";
import Link from "next/link";
import { firstSearchParam } from "@/lib/constant/blogs";
import {
  getProjects,
  getServicesWithCounts,
  type Project,
} from "@/lib/constant/portfolio";
import { cn } from "@/lib/utils";

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

const FEATURED_COUNT = 3;

export default async function WorkSidebar({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const query = await searchParams;
  const activeService = firstSearchParam(query.service);
  const featured = getProjects().slice(0, FEATURED_COUNT);
  const services = getServicesWithCounts();
  const total = getProjects().length;

  return (
    <div>
      <section>
        <h2 className="text-sm font-semibold tracking-tight">Featured work</h2>
        <ul className="mt-4 space-y-4">
          {featured.map((project) => (
            <li key={project.slug}>
              <FeaturedRow project={project} />
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-8 border-t border-border pt-6">
        <h2 className="text-sm font-semibold tracking-tight">Service lines</h2>
        <ul className="mt-3">
          <ServiceRow
            name="All work"
            count={total}
            isActive={!activeService}
            href="/portfolio/our-work"
          />
          {services.map((service) => (
            <ServiceRow
              key={service.slug}
              name={service.name}
              count={service.count}
              isActive={service.slug === activeService}
              href={
                service.slug === activeService
                  ? "/portfolio/our-work"
                  : `/portfolio/our-work?service=${encodeURIComponent(service.slug)}`
              }
            />
          ))}
        </ul>
      </section>
    </div>
  );
}

function FeaturedRow({ project }: { project: Project }) {
  return (
    <Link
      href={`/portfolio/case-studies/${project.slug}`}
      className="group grid grid-cols-[4.5rem_1fr] items-start gap-4"
    >
      <span className="relative block aspect-4/3 overflow-hidden rounded-xl bg-muted">
        <Image
          src={project.cover.src}
          alt={project.cover.alt}
          fill
          sizes="72px"
          className="object-cover"
        />
      </span>
      <span className="block min-w-0">
        <span className="block text-xs tabular-nums text-muted-foreground">
          {project.client} · {project.year}
        </span>
        <span className="mt-1 block text-[15px]  leading-snug font-medium group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">
          {project.title}
        </span>
      </span>
    </Link>
  );
}

function ServiceRow({
  name,
  count,
  isActive,
  href,
}: {
  name: string;
  count: number;
  isActive: boolean;
  href: string;
}) {
  return (
    <li>
      <Link
        href={href}
        aria-current={isActive ? "page" : undefined}
        className="group flex items-baseline gap-3 py-1.5 text-sm"
      >
        <span
          className={cn(
            "min-w-0 truncate transition-colors",
            isActive
              ? "font-medium text-foreground"
              : "text-muted-foreground group-hover:text-foreground",
          )}
        >
          {name}
        </span>
        <span
          aria-hidden="true"
          className="min-w-4 flex-1 self-center border-b border-dashed border-border"
        />
        <span
          className={cn(
            "shrink-0 rounded-full text-xs tabular-nums",
            isActive
              ? "bg-foreground px-2 py-0.5 font-medium text-background"
              : "text-muted-foreground",
          )}
        >
          {count}
        </span>
      </Link>
    </li>
  );
}
