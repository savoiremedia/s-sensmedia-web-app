import Link from "next/link";
import { firstSearchParam } from "@/lib/constant/blogs";
import { getProjects, getServicesWithCounts } from "@/lib/constant/portfolio";
import { cn } from "@/lib/utils";

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

export default async function WorkSidebar({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const query = await searchParams;
  const activeService = firstSearchParam(query.service);
  const services = getServicesWithCounts();
  const total = getProjects().length;

  return (
    <div>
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
    </div>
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
