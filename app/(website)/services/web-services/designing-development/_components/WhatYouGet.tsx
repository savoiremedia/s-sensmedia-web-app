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
  SketchArrow,
  Sparkle,
  Squiggle,
} from "@/app/(website)/_components/Doodles";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import ScrollShape from "@/components/ScrollShape";
import { WEB_DELIVERABLES } from "@/lib/constant/designing-development";
import { cn } from "@/lib/utils";

const PILLAR_ACCENTS = ["#FF8A5C", "#FFD84D", "#132B3F"] as const;

const PILLAR_NUMBERS = [
  "text-[#FF8A5C]/35 group-hover:text-[#FF8A5C]",
  "text-[#FFD84D]/70 group-hover:text-[#FFD84D]",
  "text-[#132B3F]/25 group-hover:text-[#132B3F]",
] as const;

const EASE = [0.22, 1, 0.36, 1] as const;

export type WhatYouGetData = {
  heading: string;
  description: string;
  deliverables: typeof WEB_DELIVERABLES;
};

export const DEFAULT_DATA: WhatYouGetData = {
  heading: "What you get from S-Sense Media",
  description:
    "Every build ships with the same three things, whether it's a landing page or a full e-commerce store.",
  deliverables: WEB_DELIVERABLES,
};

export default function WhatYouGet({
  data = DEFAULT_DATA,
}: {
  data?: WhatYouGetData;
}) {
  const { heading, description, deliverables } = data;
  const ruleRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ruleRef,
    offset: ["start 0.95", "start 0.6"],
  });
  // The rule draws itself across as the section arrives — one quiet,
  // scroll-linked moment that sets up the three columns.
  const ruleScale = useTransform(
    scrollYProgress,
    [0, 1],
    reduced ? [1, 1] : [0, 1],
  );

  return (
    <section
      className="relative overflow-hidden border-t py-16 md:px-10 md:py-20"
      aria-label="What you get"
    >
      <DoodleLayer>
        <Halftone className="absolute top-6 right-[6%] hidden size-14 text-foreground/10 lg:block" />
        <PlusGrid className="absolute bottom-8 left-[4%] hidden size-10 text-[#FF8A5C]/15 xl:block" />
        <ScrollShape
          rotate={30}
          drift={0.05}
          className="absolute top-1/2 right-[18%] hidden size-4 text-[#FFD84D]/70 md:block"
        >
          <Sparkle className="size-full" />
        </ScrollShape>
      </DoodleLayer>

      <ScrollStagger className="relative">
        <ScrollStaggerItem y={20}>
          <div className="grid gap-6 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <h2 className="mt-4 text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-black tracking-tight text-balance">
                {heading}
              </h2>
              <motion.div
                aria-hidden="true"
                initial={{ scaleX: 0, opacity: 0 }}
                whileInView={{ scaleX: 1, opacity: 1 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                transition={
                  reduced
                    ? { duration: 0 }
                    : { duration: 0.9, delay: 0.15, ease: EASE }
                }
                className="mt-4 w-40 origin-left"
              >
                <Squiggle className="w-full text-[#FF8A5C]" />
              </motion.div>
            </div>
            <p className="max-w-[42ch] leading-relaxed text-muted-foreground md:col-span-5">
              {description}
            </p>
          </div>
        </ScrollStaggerItem>

        <div ref={ruleRef} className="relative mt-12 h-px bg-border/70">
          <motion.span
            aria-hidden="true"
            style={{ scaleX: ruleScale }}
            className="absolute inset-0 origin-left bg-[#FF8A5C]"
          />
        </div>

        <div className="mt-10 grid gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-0">
          {deliverables.map(({ title, description }, index) => (
            <ScrollStaggerItem
              key={title}
              y={28}
              className="md:border-l md:border-border md:px-8 md:first:border-l-0 md:first:pl-0 md:last:pr-0"
            >
              <article className="group flex h-full flex-col">
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "text-[clamp(2rem,4vw,2.75rem)] leading-none font-black tracking-tighter transition-colors duration-500 motion-reduce:transition-none",
                      PILLAR_NUMBERS[index],
                    )}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-px w-8 transition-all duration-500 group-hover:w-14 motion-reduce:transition-none"
                    style={{
                      backgroundColor:
                        PILLAR_ACCENTS[index % PILLAR_ACCENTS.length],
                    }}
                  />
                </div>

                <h3 className="mt-5 text-xl font-semibold tracking-tight">
                  {title}
                </h3>
                <span
                  aria-hidden="true"
                  className="mt-2 block h-0.5 w-0 rounded-full transition-all duration-500 group-hover:w-16 motion-reduce:transition-none"
                  style={{
                    backgroundColor:
                      PILLAR_ACCENTS[index % PILLAR_ACCENTS.length],
                  }}
                />
                <p className="mt-3 max-w-[42ch] leading-relaxed text-muted-foreground">
                  {description}
                </p>

                <SketchArrow
                  aria-hidden="true"
                  className="mt-5 size-7 -translate-x-2 text-[#FF8A5C] opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-80 motion-reduce:translate-x-0 motion-reduce:opacity-80 motion-reduce:transition-none"
                />
              </article>
            </ScrollStaggerItem>
          ))}
        </div>
      </ScrollStagger>
    </section>
  );
}
