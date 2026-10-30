"use client";

import { useEffect, useRef, useState } from "react";
import { Sparkle } from "@/app/(website)/_components/Doodles";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import TypingText from "@/components/TypingText";
import { INK_STYLES, type SectionWithDepth } from "@/lib/constant/case-study";
import { cn } from "@/lib/utils";
import CaseCard from "./CaseCard";

/** Distance from the top of the viewport where the first card pins. */
const STACK_BASE_REM = 7;
/** Extra breathing room left between two pinned cards in the same column. */
const STACK_GAP_REM = 1.5;

interface CategorySectionProps {
  section: SectionWithDepth;
  sectionIndex: number;
}

export default function CategorySection({
  section,
  sectionIndex,
}: CategorySectionProps) {
  const ink = INK_STYLES[sectionIndex % INK_STYLES.length];
  const listRef = useRef<HTMLUListElement>(null);
  const [stackOffsets, setStackOffsets] = useState<number[]>([]);

  // Pinned cards stack inside their column, so each one has to start below the
  // card above it - otherwise the next card slides over the copy of the one
  // before. Card heights are only known after render, so measure them and feed
  // the running offsets back as each card's sticky `top`.
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const measure = () => {
      const items = Array.from(list.children) as HTMLLIElement[];
      const styles = getComputedStyle(list);
      const columns =
        styles.gridTemplateColumns.split(" ").filter(Boolean).length || 1;
      const gapPx = (parseFloat(styles.rowGap) || 0) + STACK_GAP_REM * 16;
      const lastIndex = items.length - 1;
      const lastSpansBoth =
        columns > 1 && section.projects.length % 2 === 1 && lastIndex >= 0;

      const bottoms = new Array(columns).fill(0);
      const offsets: number[] = [];

      items.forEach((item, index) => {
        const card = item.firstElementChild as HTMLElement | null;
        const height = card?.getBoundingClientRect().height ?? 0;

        if (columns === 1) {
          offsets.push(bottoms[0]);
          bottoms[0] += height + gapPx;
          return;
        }
        if (lastSpansBoth && index === lastIndex) {
          offsets.push(Math.max(...bottoms));
          return;
        }
        const column = index % columns;
        offsets.push(bottoms[column]);
        bottoms[column] += height + gapPx;
      });

      setStackOffsets(offsets);
    };

    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(list);
    for (const item of Array.from(list.children)) {
      const card = item.firstElementChild;
      if (card) observer.observe(card);
    }
    window.addEventListener("resize", measure);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [section.projects]);

  return (
    <ScrollStagger className="mt-20 first:mt-0 lg:mt-28">
      <ScrollStaggerItem className="flex flex-wrap items-center gap-4 lg:gap-6">
        <h2 className="text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[0.95] font-black tracking-tight text-[#132B3F] w-auto">
          <TypingText speed={0.09}>{section.label}</TypingText>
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
          className="doodle-drift hidden size-4 text-[#FF8A5C]/70 sm:block"
          style={{ animationDelay: `${sectionIndex * 0.8}s` }}
        />
      </ScrollStaggerItem>

      <ul
        ref={listRef}
        className="mt-8 grid grid-cols-1 gap-6 lg:mt-10 lg:grid-cols-2 lg:gap-16"
      >
        {section.projects.map((project, i) => {
          const isLone =
            section.projects.length % 2 === 1 &&
            i === section.projects.length - 1;
          const depth = section.startIndex + Math.floor(i / 2);
          const offset = stackOffsets[i];

          return (
            <li
              key={project.slug}
              className={cn("lg:sticky", isLone ? "lg:col-span-2" : "")}
              style={{
                top:
                  offset === undefined
                    ? undefined
                    : `calc(${STACK_BASE_REM}rem + ${offset}px)`,
                zIndex: 100 - depth,
              }}
            >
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
    </ScrollStagger>
  );
}
