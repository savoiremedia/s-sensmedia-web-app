"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useRef } from "react";
import {
  DoodleLayer,
  Halftone,
  PlusGrid,
  Sparkle,
  Squiggle,
} from "@/app/(website)/_components/Doodles";
import ScrollReveal, {
  ScrollStagger,
  ScrollStaggerItem,
} from "@/components/ScrollReveal";
import ScrollShape from "@/components/ScrollShape";
import { BUILD_PHASES } from "@/lib/constant/designing-development";
import { cn } from "@/lib/utils";

const PHASE_DOTS = [
  "bg-primary",
  "bg-[#FFD84D]",
  "bg-[#FF8A5C]",
  "bg-foreground",
] as const;

const PHASE_ACCENTS = ["#132B3F", "#FFD84D", "#FF8A5C", "#132B3F"] as const;

export type BuildTimelineData = {
  heading: string;
  description: string;
  phases: typeof BUILD_PHASES;
  phaseOf: string;
  totalPhases: string;
  leaveWith: string;
};

export const DEFAULT_DATA: BuildTimelineData = {
  heading: "How a build runs",
  description:
    "From the first concept through to maintenance, you always know which phase you're in and what happens next.",
  phases: BUILD_PHASES,
  phaseOf: "Phase",
  totalPhases: "04",
  leaveWith: "You leave with",
};

export default function BuildTimeline({
  data = DEFAULT_DATA,
}: {
  data?: BuildTimelineData;
}) {
  const { heading, description, phases, phaseOf, totalPhases, leaveWith } =
    data;
  const listRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 85%", "end 65%"],
  });
  const fill = useTransform(scrollYProgress, [0, 1], reduced ? [1, 1] : [0, 1]);

  return (
    <section
      className="relative overflow-hidden border-t py-16 md:px-10 md:py-20"
      aria-label="How a build runs"
    >
      <DoodleLayer>
        <Halftone className="absolute top-8 right-0 hidden size-16 text-foreground/10 lg:block" />
        <PlusGrid className="absolute bottom-8 left-[3%] hidden size-12 text-[#FF8A5C]/15 xl:block" />
        <ScrollShape
          rotate={30}
          drift={0.05}
          className="absolute top-1/3 right-[14%] hidden size-4 text-[#FFD84D]/70 md:block"
        >
          <Sparkle className="size-full" />
        </ScrollShape>
      </DoodleLayer>

      <ScrollReveal className="relative">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <h2 className="mt-4 text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-black tracking-tight text-balance">
              {heading}
            </h2>
            <Squiggle aria-hidden="true" className="mt-4 w-40 text-[#FF8A5C]" />
          </div>
          <p className="max-w-[42ch] leading-relaxed text-muted-foreground md:col-span-5">
            {description}
          </p>
        </div>
      </ScrollReveal>

      <div ref={listRef} className="relative mt-14">
        <ScrollStagger gap={0.12}>
          <ol className="relative grid gap-12 md:grid-cols-4 md:gap-6">
            <span
              aria-hidden="true"
              className="absolute top-0 right-0 left-0 hidden h-px bg-border md:block"
            />
            <motion.span
              aria-hidden="true"
              style={{ scaleX: fill }}
              className="absolute top-0 right-0 left-0 hidden h-px origin-left bg-[#FF8A5C] md:block"
            />
            <span
              aria-hidden="true"
              className="absolute top-7 bottom-7 left-0 w-px bg-border md:hidden"
            />
            <motion.span
              aria-hidden="true"
              style={{ scaleY: fill }}
              className="absolute top-7 bottom-7 left-0 w-px origin-top bg-[#FF8A5C] md:hidden"
            />
            {phases.map(({ phase, title, description, artifact }, index) => (
              <li
                key={phase}
                className="group relative pt-6 pl-7 md:pt-8 md:pl-0"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute top-7 left-0 size-2.5 -translate-x-1/2 rounded-full ring-4 ring-background md:hidden",
                    PHASE_DOTS[index],
                  )}
                />
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute top-0 left-0 hidden size-2.5 -translate-y-1/2 rounded-full ring-4 ring-background md:block",
                    PHASE_DOTS[index],
                  )}
                />
                <ScrollStaggerItem y={28}>
                  <span className="font-mono text-[0.62rem] font-bold tracking-[0.18em] text-muted-foreground uppercase">
                    {phaseOf} {phase} / {totalPhases}
                  </span>
                  <span
                    aria-hidden="true"
                    className="mt-2 block text-[clamp(2rem,4vw,2.75rem)] leading-none font-black tracking-tighter text-foreground/20 transition-colors duration-500 group-hover:text-[#FF8A5C] motion-reduce:transition-none"
                  >
                    {phase}
                  </span>
                  <span
                    aria-hidden="true"
                    className="mt-4 block h-1 w-12 rounded-full"
                    style={{ backgroundColor: PHASE_ACCENTS[index] }}
                  />
                  <h3 className="mt-4 text-[clamp(1.15rem,1.5vw,1.35rem)] leading-tight font-bold tracking-tight">
                    {title}
                  </h3>
                  <p className="mt-3 max-w-2xs text-sm leading-relaxed text-muted-foreground">
                    {description}
                  </p>
                  <p className="mt-5 max-w-xs -rotate-1 rounded-xl border-2 border-dashed border-[#132B3F]/25 bg-[#FFF4DE] px-4 py-3 text-sm leading-snug">
                    <span className="block font-mono text-[0.6rem] font-extrabold tracking-[0.18em] text-[#132B3F]/60 uppercase">
                      {leaveWith}
                    </span>
                    <span className="mt-1.5 block font-medium text-[#132B3F]">
                      {artifact}.
                    </span>
                  </p>
                </ScrollStaggerItem>
              </li>
            ))}
          </ol>
        </ScrollStagger>
      </div>
    </section>
  );
}
