"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useRef } from "react";
import CircleTextBadge from "@/app/(website)/_components/CircleTextBadge";
import {
  DoodleLayer,
  Halftone,
  PlusGrid,
  Sparkle,
  Squiggle,
} from "@/app/(website)/_components/Doodles";
import ParallaxImage from "@/components/ParallaxImage";
import ScrollReveal, {
  ScrollStagger,
  ScrollStaggerItem,
} from "@/components/ScrollReveal";
import ScrollShape from "@/components/ScrollShape";
import {
  BUILD_IMAGE,
  BUILD_SPEC,
  TOOLKIT,
} from "@/lib/constant/designing-development";
import { cn } from "@/lib/utils";

const CROP_PATH = "M0 12V0h12M28 0h12v12M40 28v12H28M12 40H0V28";

const EASE = [0.22, 1, 0.36, 1] as const;

export type BuildSpecData = {
  heading: string;
  description: string;
  image: typeof BUILD_IMAGE;
  sticker: string;
  sealWords: string;
  captionLeft: string;
  captionRight: string;
  specs: typeof BUILD_SPEC;
  toolkitLabel: string;
  toolkit: typeof TOOLKIT;
};

export const DEFAULT_DATA: BuildSpecData = {
  heading: "What “built properly” actually means",
  description:
    "The checks we run before a site goes live - and the toolkit we reach for to pass them.",
  image: BUILD_IMAGE,
  sticker: "Checked, then launched",
  sealWords: "Six checks · Every build · ",
  captionLeft: "Every page, every breakpoint",
  captionRight: "Designed · Built · Handed over",
  specs: BUILD_SPEC,
  toolkitLabel: "Toolkit",
  toolkit: TOOLKIT,
};

export default function BuildSpec({
  data = DEFAULT_DATA,
}: {
  data?: BuildSpecData;
}) {
  const {
    heading,
    description,
    image,
    sticker,
    sealWords,
    captionLeft,
    captionRight,
    specs,
    toolkitLabel,
    toolkit,
  } = data;
  const posterRef = useRef<HTMLDivElement>(null);
  const ledgerRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress: posterProgress } = useScroll({
    target: posterRef,
    offset: ["start end", "end start"],
  });
  const tilt = useTransform(
    posterProgress,
    [0, 0.5],
    reduced ? [0, 0] : [2.5, 0],
  );

  // The ledger fills itself as the section passes through the viewport —
  // a spec sheet being ticked off, one check at a time.
  const { scrollYProgress: ledgerProgress } = useScroll({
    target: ledgerRef,
    offset: ["start 85%", "end 70%"],
  });
  const railFill = useTransform(
    ledgerProgress,
    [0, 1],
    reduced ? [1, 1] : [0, 1],
  );

  return (
    <section
      className="relative overflow-hidden border-t md:bg-[#FFF4DE] py-16 md:px-10 md:py-20"
      aria-label="The build spec"
    >
      <DoodleLayer>
        <Halftone className="absolute top-8 right-[4%] hidden size-16 text-[#132B3F]/10 lg:block" />
        <PlusGrid className="absolute bottom-10 left-[3%] hidden size-12 text-[#FF8A5C]/20 xl:block" />
        <ScrollShape
          rotate={44}
          drift={0.06}
          className="absolute top-1/3 left-[46%] hidden size-4 text-[#FF8A5C]/60 md:block"
        >
          <Sparkle className="doodle-drift size-full" />
        </ScrollShape>
      </DoodleLayer>

      <ScrollReveal className="relative">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <h2 className="mt-4 text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-black tracking-tight text-balance text-[#132B3F]">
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
          <p className="max-w-[42ch] leading-relaxed text-[#132B3F]/75 md:col-span-5">
            {description}
          </p>
        </div>
      </ScrollReveal>

      <div className="relative mt-14 grid items-start gap-12 lg:grid-cols-12 lg:gap-x-14">
        <div ref={posterRef} className="lg:col-span-7">
          <ScrollReveal y={36}>
            <motion.div style={{ rotate: tilt }} className="relative">
              <span
                aria-hidden="true"
                className="absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-3xl border-2 border-[#FF8A5C]"
              />
              <div className="relative overflow-hidden rounded-3xl border-2 border-[#132B3F] bg-[#132B3F]">
                <ParallaxImage
                  src={image.src}
                  alt={image.alt}
                  className="aspect-4/3 sm:aspect-16/10"
                  sizes="(max-width: 1024px) 92vw, 56vw"
                  amount={8}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#132B3F]/45 to-transparent"
                />
                <div className="absolute bottom-4 left-4 inline-flex -rotate-2 items-center gap-2 rounded-full bg-[#FFF4DE] px-4 py-2 text-[0.65rem] font-extrabold tracking-[0.16em] text-[#132B3F] uppercase shadow-lg">
                  <Sparkle
                    aria-hidden="true"
                    className="size-3 text-[#FF8A5C]"
                  />
                  {sticker}
                </div>

                <CircleTextBadge
                  id="build-spec-seal"
                  words={sealWords}
                  textClass="fill-[#132B3F]"
                  size="size-20 md:size-24"
                  className="right-4 bottom-4 rounded-full border-2 border-[#132B3F] bg-[#FFF4DE] drop-shadow-lg"
                  duration={24}
                  reverse
                />
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-3 -left-3 hidden size-8 text-[#FF8A5C] sm:block"
              >
                <svg
                  viewBox="0 0 40 40"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="size-full"
                >
                  <path d={CROP_PATH} />
                </svg>
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-3 -bottom-3 hidden size-8 rotate-180 text-[#FF8A5C] sm:block"
              >
                <svg
                  viewBox="0 0 40 40"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="size-full"
                >
                  <path d={CROP_PATH} />
                </svg>
              </div>

              <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t border-[#132B3F]/20 pt-4">
                <span className="font-mono text-[0.68rem] font-extrabold tracking-[0.18em] text-[#132B3F] uppercase">
                  {captionLeft}
                </span>
                <span className="font-mono text-[0.68rem] font-semibold tracking-[0.14em] text-[#132B3F]/55 uppercase">
                  {captionRight}
                </span>
              </div>
            </motion.div>
          </ScrollReveal>
        </div>

        <div ref={ledgerRef} className="relative pl-7 lg:col-span-5">
          <span
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-px bg-[#132B3F]/15"
          />
          <motion.span
            aria-hidden="true"
            style={{ scaleY: railFill }}
            className="absolute inset-y-0 left-0 w-px origin-top bg-[#FF8A5C]"
          />

          <ScrollStagger gap={0.07}>
            {specs.map(({ code, label, description }) => (
              <ScrollStaggerItem
                key={code}
                y={18}
                className="group relative border-b border-[#132B3F]/15 py-4 transition-colors duration-300 first:border-t first:border-[#132B3F]/15 hover:bg-[#132B3F]/[0.03] motion-reduce:transition-none"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-1/2 -left-7 size-2 -translate-y-1/2 rounded-full bg-[#132B3F]/25 transition-colors duration-300 group-hover:bg-[#FF8A5C] motion-reduce:transition-none"
                />
                <div className="flex items-baseline gap-3">
                  <span className="w-6 shrink-0 font-mono text-[0.65rem] font-bold tabular-nums text-[#132B3F]/40">
                    {code}
                  </span>
                  <span className="font-mono text-[0.7rem] font-extrabold tracking-[0.18em] text-[#132B3F] uppercase transition-colors duration-300 group-hover:text-[#FF8A5C] motion-reduce:transition-none">
                    {label}
                  </span>
                  <span
                    aria-hidden="true"
                    className="ml-auto h-px w-0 shrink-0 bg-[#FF8A5C] transition-all duration-500 group-hover:w-8 motion-reduce:transition-none"
                  />
                </div>
                <p className="mt-1.5 pl-9 text-sm leading-relaxed text-[#132B3F]/70">
                  {description}
                </p>
              </ScrollStaggerItem>
            ))}
          </ScrollStagger>
        </div>
      </div>

      <ScrollReveal
        delay={0.1}
        className="relative mt-12 flex flex-col gap-4 border-t border-[#132B3F]/15 pt-6 sm:flex-row sm:items-center sm:justify-between"
      >
        <span className="flex items-center gap-2 font-mono text-[0.65rem] font-extrabold tracking-[0.2em] text-[#132B3F]/60 uppercase">
          <Sparkle
            aria-hidden="true"
            className="doodle-drift size-3.5 text-[#FF8A5C]"
          />
          {toolkitLabel}
        </span>
        <ul className="flex flex-wrap gap-2.5">
          {toolkit.map((tool, index) => (
            <li
              key={tool}
              className={cn(
                "rounded-full border border-dashed border-[#132B3F]/30 px-3.5 py-1.5 font-mono text-xs font-semibold text-[#132B3F] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#132B3F] hover:bg-[#132B3F] hover:text-[#FFF4DE] hover:rotate-0 motion-reduce:rotate-0 motion-reduce:transition-none",
                index % 2 === 0 ? "-rotate-1" : "rotate-1",
              )}
            >
              {tool}
            </li>
          ))}
        </ul>
      </ScrollReveal>
    </section>
  );
}
