"use client";

import { Filter } from "lucide-react";
import { CATEGORIES } from "@/lib/constant/case-study";
import type { Project } from "@/lib/constant/portfolio";
import { cn } from "@/lib/utils";

interface FilterTabsProps {
  projects: Project[];
  activeCategory: string;
  onChange: (id: string) => void;
}

export default function FilterTabs({
  projects,
  activeCategory,
  onChange,
}: FilterTabsProps) {
  return (
    <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
        <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#132B3F]/70 dark:text-[#FFF4DE]/70">
          <Filter className="size-3.5" />
          Filter by:
        </span>

        {CATEGORIES.map((cat, catIndex) => {
          const count =
            cat.id === "all"
              ? projects.length
              : projects.filter((p) => cat.services?.includes(p.service))
                  .length;

          const isSelected = activeCategory === cat.id;

          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onChange(cat.id)}
              className={cn(
                "inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition-all duration-300",
                isSelected
                  ? "bg-[#132B3F] text-[#FFF4DE] shadow-md dark:bg-primary dark:text-primary-foreground motion-safe:scale-105"
                  : "border border-border bg-muted/40 text-muted-foreground hover:border-foreground/30 hover:text-foreground",
                catIndex % 2 === 0
                  ? "motion-safe:hover:-rotate-1"
                  : "motion-safe:hover:rotate-1",
              )}
            >
              <span>{cat.label}</span>
              <span
                className={cn(
                  "rounded-full px-1.5 py-0.5 text-[0.65rem] tabular-nums font-extrabold",
                  isSelected
                    ? "bg-white/20 text-white"
                    : "bg-muted text-foreground/70",
                )}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
