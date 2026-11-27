"use client";

import { cn } from "cn";
import { Search } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";

type Status = "all" | "draft" | "scheduled" | "published" | "archived";

const TABS: { key: Status; label: string }[] = [
  { key: "all", label: "All" },
  { key: "draft", label: "Drafts" },
  { key: "scheduled", label: "Scheduled" },
  { key: "published", label: "Published" },
  { key: "archived", label: "Archived" },
];

const TAB_BADGE: Record<Status, string> = {
  all: "bg-[#132B3F] text-[#FFF4DE]",
  draft: "bg-[#FF8A5C]/25 text-[#A8431B]",
  scheduled: "bg-[#FFD84D]/50 text-[#7A5A00]",
  published: "bg-[#132B3F]/10 text-[#132B3F]",
  archived: "bg-[#132B3F]/8 text-[#132B3F]/60",
};

function Filters({
  q,
  status,
  counts,
}: {
  q: string;
  status: Status;
  counts: Record<Status, number>;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [value, setValue] = useState(q);

  useEffect(() => setValue(q), [q]);

  useEffect(() => {
    if (value === q) return;
    const timer = setTimeout(() => {
      const params = new URLSearchParams(searchParams.toString());
      if (value) params.set("q", value);
      else params.delete("q");
      params.delete("page");
      const qs = params.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    }, 350);
    return () => clearTimeout(timer);
  }, [value, q, pathname, router, searchParams]);

  const hrefFor = (key: Status) => {
    const params = new URLSearchParams();
    if (key !== "all") params.set("status", key);
    if (q) params.set("q", q);
    const qs = params.toString();
    return qs ? `${pathname}?${qs}` : pathname;
  };

  return (
    <div className="grid gap-4">
      <div className="relative">
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-[#132B3F]/40"
        />
        <label htmlFor="blog-search" className="sr-only">
          Search posts by title
        </label>
        <input
          id="blog-search"
          type="search"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="Search posts by title…"
          className="h-11 w-full rounded-xl border border-[#132B3F]/12 bg-white pr-4 pl-10 text-sm text-[#132B3F] placeholder:text-[#132B3F]/40 focus:border-[#132B3F]/40 focus:ring-2 focus:ring-[#132B3F]/15 outline-none"
        />
      </div>

      <ul className="flex flex-wrap gap-2">
        {TABS.map((tab) => {
          const active = status === tab.key;
          return (
            <li key={tab.key}>
              <Link
                href={hrefFor(tab.key)}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "inline-flex h-9 items-center gap-2 rounded-xl border px-3.5 text-sm transition-colors outline-none",
                  "focus-visible:ring-2 focus-visible:ring-[#132B3F]/30",
                  active
                    ? "border-[#132B3F]/10 bg-white font-bold text-[#132B3F] shadow-[0_1px_2px_rgba(19,43,63,0.06),0_10px_20px_-16px_rgba(19,43,63,0.5)]"
                    : "border-transparent bg-transparent font-medium text-[#132B3F]/60 hover:bg-[#132B3F]/5 hover:text-[#132B3F]",
                )}
              >
                {tab.label}
                <span
                  className={cn(
                    "rounded-full px-1.5 py-0.5 text-[0.68rem] font-bold tabular-nums",
                    active
                      ? TAB_BADGE[tab.key]
                      : "bg-[#132B3F]/8 text-[#132B3F]/60",
                  )}
                >
                  {counts[tab.key]}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function BlogFilters(props: {
  q: string;
  status: Status;
  counts: Record<Status, number>;
}) {
  return (
    <Suspense fallback={null}>
      <Filters {...props} />
    </Suspense>
  );
}
