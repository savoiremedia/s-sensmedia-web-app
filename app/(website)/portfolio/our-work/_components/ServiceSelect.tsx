"use client";

import { useRouter } from "next/navigation";

type ServiceOption = { name: string; slug: string; count: number };

export default function ServiceSelect({
  services,
  total,
  active,
}: {
  services: ServiceOption[];
  total: number;
  active?: string;
}) {
  const router = useRouter();

  return (
    <div className="relative inline-flex">
      <select
        aria-label="Filter work by service line"
        value={active ?? ""}
        onChange={(event) => {
          const slug = event.target.value;
          router.push(
            slug
              ? `/portfolio/our-work?service=${encodeURIComponent(slug)}`
              : "/portfolio/our-work",
          );
        }}
        className="h-9 cursor-pointer appearance-none rounded-full border border-border bg-background pr-9 pl-4 text-sm font-medium text-foreground transition-colors hover:border-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
      >
        <option value="">All work ({total})</option>
        {services.map((service) => (
          <option key={service.slug} value={service.slug}>
            {service.name} ({service.count})
          </option>
        ))}
      </select>
      <svg
        aria-hidden="true"
        viewBox="0 0 12 12"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="pointer-events-none absolute top-1/2 right-3.5 h-3 w-3 -translate-y-1/2 text-muted-foreground"
      >
        <path d="M2.5 4.5 6 8l3.5-3.5" />
      </svg>
    </div>
  );
}
