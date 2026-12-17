"use client";

import { cn } from "cn";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, FileText, LayoutDashboard, MapPin } from "lucide-react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";

export type NavStatus =
  | "all"
  | "draft"
  | "scheduled"
  | "published"
  | "archived";
export type NavCounts = Record<NavStatus, number>;

const SUB_ITEMS: { key: NavStatus; label: string }[] = [
  { key: "all", label: "All posts" },
  { key: "draft", label: "Drafts" },
  { key: "scheduled", label: "Scheduled" },
  { key: "published", label: "Published" },
  { key: "archived", label: "Archived" },
];

const BADGE_CLASS: Record<NavStatus, string> = {
  all: "bg-[#132B3F] text-[#FFF4DE]",
  draft: "bg-[#FF8A5C]/25 text-[#A8431B]",
  scheduled: "bg-[#FFD84D]/50 text-[#7A5A00]",
  published: "bg-[#132B3F]/10 text-[#132B3F]",
  archived: "bg-[#132B3F]/8 text-[#132B3F]/60",
};

const EASE: [number, number, number, number] = [0.2, 0, 0, 1];
const PILL =
  "shadow-[0_1px_2px_rgba(19,43,63,0.06),0_12px_24px_-16px_rgba(19,43,63,0.5)]";

/** White active pill. Slides between items via shared layoutId; static under reduced motion. */
function Pill({
  id,
  reduce,
  transition,
}: {
  id: string;
  reduce: boolean | null;
  transition: { duration: number; ease: [number, number, number, number] };
}) {
  const className = `absolute inset-0 rounded-2xl bg-white ${PILL}`;
  if (reduce) return <span aria-hidden="true" className={className} />;
  return (
    <motion.span
      aria-hidden="true"
      layoutId={id}
      transition={transition}
      className={className}
    />
  );
}

function NavItems({
  counts,
  pillId,
  onNavigate,
}: {
  counts: NavCounts;
  pillId: string;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const reduce = useReducedMotion();

  const onBlog = pathname.startsWith("/admin/blog-management");
  const onLocations = pathname.startsWith("/admin/locations");
  const activeStatus = (searchParams.get("status") ?? "all") as NavStatus;
  const q = searchParams.get("q") ?? "";

  const [open, setOpen] = useState(onBlog);
  useEffect(() => setOpen(onBlog), [onBlog]);

  const transition = { duration: reduce ? 0 : 0.22, ease: EASE };

  const hrefFor = (key: NavStatus) => {
    const params = new URLSearchParams();
    if (key !== "all") params.set("status", key);
    if (q) params.set("q", q);
    const qs = params.toString();
    return qs ? `/admin/blog-management?${qs}` : "/admin/blog-management";
  };

  return (
    <div className="grid gap-1">
      <Link
        href="/admin/dashboard"
        onClick={onNavigate}
        aria-current={!onBlog && !onLocations ? "page" : undefined}
        className={cn(
          "relative flex items-center gap-3 rounded-2xl px-3 py-2.5 text-[0.95rem] transition-colors outline-none",
          "focus-visible:ring-2 focus-visible:ring-[#132B3F]/30",
          !onBlog && !onLocations
            ? "font-semibold text-[#132B3F]"
            : "text-[#132B3F]/70 hover:bg-[#132B3F]/5 hover:text-[#132B3F]",
        )}
      >
        {!onBlog && !onLocations && (
          <Pill id={pillId} reduce={reduce} transition={transition} />
        )}
        <LayoutDashboard
          aria-hidden="true"
          strokeWidth={1.75}
          className="relative size-[18px] shrink-0"
        />
        <span className="relative">Dashboard</span>
      </Link>

      <Link
        href="/admin/locations"
        onClick={onNavigate}
        aria-current={onLocations ? "page" : undefined}
        className={cn(
          "relative flex items-center gap-3 rounded-2xl px-3 py-2.5 text-[0.95rem] transition-colors outline-none",
          "focus-visible:ring-2 focus-visible:ring-[#132B3F]/30",
          onLocations
            ? "font-semibold text-[#132B3F]"
            : "text-[#132B3F]/70 hover:bg-[#132B3F]/5 hover:text-[#132B3F]",
        )}
      >
        {onLocations && (
          <Pill id={pillId} reduce={reduce} transition={transition} />
        )}
        <MapPin
          aria-hidden="true"
          strokeWidth={1.75}
          className="relative size-[18px] shrink-0"
        />
        <span className="relative">Locations</span>
      </Link>

      <div>
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="admin-blog-subnav"
          className={cn(
            "flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-[0.95rem] transition-colors outline-none",
            "focus-visible:ring-2 focus-visible:ring-[#132B3F]/30",
            onBlog
              ? "font-semibold text-[#132B3F]"
              : "text-[#132B3F]/70 hover:bg-[#132B3F]/5 hover:text-[#132B3F]",
          )}
        >
          <FileText
            aria-hidden="true"
            strokeWidth={1.75}
            className="size-[18px] shrink-0"
          />
          <span>Blog management</span>
          <ChevronDown
            aria-hidden="true"
            className={cn(
              "ml-auto size-4 shrink-0 transition-transform duration-200 motion-reduce:transition-none",
              open && "rotate-180",
            )}
          />
        </button>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id="admin-blog-subnav"
              key="subs"
              initial={reduce ? false : { height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
              transition={transition}
              className="overflow-hidden"
            >
              <div className="relative ml-[21px] mt-1 border-l border-[#132B3F]/10 py-1 pl-4">
                {SUB_ITEMS.map((item) => {
                  const active = onBlog && activeStatus === item.key;
                  return (
                    <Link
                      key={item.key}
                      href={hrefFor(item.key)}
                      onClick={onNavigate}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "relative flex items-center gap-2 rounded-2xl px-3 py-2 text-sm transition-colors outline-none",
                        "focus-visible:ring-2 focus-visible:ring-[#132B3F]/30",
                        active
                          ? "font-semibold text-[#132B3F]"
                          : "text-[#132B3F]/60 hover:bg-[#132B3F]/5 hover:text-[#132B3F]",
                      )}
                    >
                      {active && (
                        <Pill
                          id={`${pillId}-sub`}
                          reduce={reduce}
                          transition={transition}
                        />
                      )}
                      <span className="relative">{item.label}</span>
                      <span
                        className={cn(
                          "relative ml-auto rounded-full px-1.5 py-0.5 text-[0.68rem] font-bold tabular-nums",
                          BADGE_CLASS[item.key],
                        )}
                      >
                        {counts[item.key]}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function AdminNav(props: {
  counts: NavCounts;
  pillId: string;
  onNavigate?: () => void;
}) {
  return (
    <Suspense fallback={null}>
      <NavItems {...props} />
    </Suspense>
  );
}
