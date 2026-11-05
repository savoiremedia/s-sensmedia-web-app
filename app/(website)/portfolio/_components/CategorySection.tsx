"use client";

import { Sparkle } from "@/app/(website)/_components/Doodles";
import { INK_STYLES, type SectionWithDepth } from "@/lib/constant/case-study";
import { cn } from "@/lib/utils";
import CaseCard from "./CaseCard";

interface CategorySectionProps {
  section: SectionWithDepth;
  sectionIndex: number;
}

export default function CategorySection({
  section,
  sectionIndex,
}: CategorySectionProps) {
  const ink = INK_STYLES[sectionIndex % INK_STYLES.length];

  return (
    <div className="mt-20 first:mt-0 lg:mt-28">
      <div className="flex flex-wrap items-center gap-4 lg:gap-6">
        <h2 className="text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[0.95] font-black tracking-tight text-[#132B3F] w-auto">
          {section.label}
        </h2>
        <span
          className={cn(
            "inline-flex rotate-2 items-center rounded-full px-3 py-1.5 text-[0.65rem] font-extrabold tracking-[0.16em] uppercase shadow-md",
            ink,
          )}
        >
          <span className="rounded-full bg-white/25 px-2 py-0.5 tabular-nums">
            {section.count}
          </span>
        </span>
        <span
          aria-hidden="true"
          className="hidden min-w-6 flex-1 border-b-2 border-dashed border-[#132B3F]/15 sm:block"
        />
        <Sparkle
          aria-hidden="true"
          className="hidden size-4 text-[#FF8A5C]/70 sm:block"
        />
      </div>

      <ul className="mt-8 grid grid-cols-1 gap-6 lg:mt-10 lg:grid-cols-2 lg:gap-16">
        {section.projects.map((project, i) => {
          const isLone =
            section.projects.length % 2 === 1 &&
            i === section.projects.length - 1;
          const depth = section.startIndex + Math.floor(i / 2);

          return (
            <li key={project.slug} className={cn(isLone && "lg:col-span-2")}>
              <CaseCard
                project={project}
                index={depth}
                wide={isLone}
                styleIndex={depth}
              />
            </li>
          );
        })}
      </ul>
    </div>
  );
}
