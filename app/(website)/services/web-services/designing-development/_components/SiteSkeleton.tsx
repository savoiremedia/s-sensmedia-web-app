"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";
import { type ReactNode, useRef } from "react";
import {
  DoodleLayer,
  PlusGrid,
  Sparkle,
  Squiggle,
} from "@/app/(website)/_components/Doodles";
import BrowserFrame from "@/components/BrowserFrame";
import ScrollReveal, {
  SCROLL_EASE,
  ScrollStagger,
} from "@/components/ScrollReveal";
import ScrollShape from "@/components/ScrollShape";
import { cn } from "@/lib/utils";

const CROP_PATH = "M0 12V0h12M28 0h12v12M40 28v12H28M12 40H0V28";

export type SiteSkeletonData = {
  heading: string;
  description: string;
  frameUrl: string;
  navLinks: string[];
  cardNotes: string[];
  blockTags: { index: string; label: string }[];
  blockNotes: string[];
  blueprintFacts: { value: string; label: string }[];
  brandName: string;
  enquireLabel: string;
  heroLine: string;
  primaryCta: string;
  secondaryCta: string;
  liveBadge: string;
  buildSheetLabel: string;
};

export const DEFAULT_DATA: SiteSkeletonData = {
  heading: "Structure first. Everything else follows.",
  description:
    "Before a single colour is chosen we settle what every page has to do - for the visitor, and for the business behind the site.",
  frameUrl: "https://yourbrand.in",
  navLinks: ["Work", "Services", "About", "Journal"],
  cardNotes: [
    "Built to load quickly on a mid-range phone",
    "Edited by your team without a developer",
    "Structured so search engines can read it",
  ],
  blockTags: [
    { index: "01", label: "Header" },
    { index: "02", label: "Hero" },
    { index: "03", label: "Action" },
    { index: "04", label: "Cards" },
  ],
  blockNotes: [
    "Four links. The rest lives in the footer.",
    "One sentence that says what you sell.",
    "One action we want. The other is a way out.",
    "Three cards that stack on a phone.",
  ],
  blueprintFacts: [
    { value: "04", label: "Blocks" },
    { value: "03", label: "Breakpoints" },
    { value: "01", label: "Page" },
  ],
  brandName: "yourbrand",
  enquireLabel: "Enquire",
  heroLine: "Considered design for growing businesses",
  primaryCta: "Start a project",
  secondaryCta: "See our work",
  liveBadge: "Live",
  buildSheetLabel: "Build sheet",
};

function CropMarks({ className }: { className?: string }) {
  const reduced = useReducedMotion();

  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
      className={className}
    >
      {reduced ? (
        <path d={CROP_PATH} />
      ) : (
        <motion.path
          d={CROP_PATH}
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, margin: "0px 0px -15% 0px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        />
      )}
    </svg>
  );
}

function Block({
  index,
  label,
  note,
  variants,
  children,
  className,
}: {
  index: string;
  label: string;
  note: string;
  variants: Variants;
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      variants={variants}
      className={cn(
        "relative rounded-lg border border-dashed border-primary/40 px-4 py-4 transition-colors duration-300 hover:border-[#FF8A5C] hover:bg-[#FFF4DE]/60 motion-reduce:transition-none",
        className,
      )}
    >
      <span className="mb-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] leading-snug font-medium text-primary md:absolute md:top-0 md:left-4 md:-translate-y-1/2 md:bg-background md:px-2">
        <span className="font-mono text-[9px] font-extrabold tracking-[0.16em] text-[#FF8A5C] uppercase">
          {index}
        </span>
        <span className="font-mono text-[9px] font-extrabold tracking-[0.16em] text-foreground/55 uppercase">
          {label}
        </span>
        <span
          aria-hidden="true"
          className="hidden h-2.5 w-px bg-border sm:block"
        />
        <span>{note}</span>
      </span>
      {children}
    </motion.div>
  );
}

export default function SiteSkeleton({
  data = DEFAULT_DATA,
}: {
  data?: SiteSkeletonData;
}) {
  const {
    heading,
    description,
    frameUrl,
    navLinks,
    cardNotes,
    blockTags,
    blockNotes,
    blueprintFacts,
    brandName,
    enquireLabel,
    heroLine,
    primaryCta,
    secondaryCta,
    liveBadge,
    buildSheetLabel,
  } = data;
  const frameRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ["start end", "end start"],
  });
  const scale = useTransform(
    scrollYProgress,
    [0, 0.5],
    reduced ? [1, 1] : [0.96, 1],
  );
  const progress = useTransform(
    scrollYProgress,
    [0.05, 0.75],
    reduced ? [1, 1] : [0, 1],
  );
  const gridOpacity = useTransform(
    scrollYProgress,
    [0.05, 0.7],
    reduced ? [0.7, 0.7] : [0.3, 1],
  );

  const blockVariants: Variants = {
    hidden: { opacity: 0, y: reduced ? 0 : 26 },
    show: {
      opacity: 1,
      y: 0,
      transition: reduced
        ? { duration: 0 }
        : { duration: 0.7, ease: SCROLL_EASE },
    },
  };

  const stickerVariants: Variants = {
    hidden: { opacity: 0, scale: reduced ? 1 : 0.7 },
    show: {
      opacity: 1,
      scale: 1,
      transition: reduced
        ? { duration: 0 }
        : { duration: 0.45, ease: SCROLL_EASE },
    },
  };

  return (
    <section
      className="relative overflow-hidden border-t py-16 md:px-10 md:py-20"
      aria-label="Structure first"
    >
      <DoodleLayer>
        <ScrollShape
          rotate={38}
          drift={0.06}
          className="absolute top-8 right-[7%] hidden size-5 text-[#FF8A5C]/55 md:block"
        >
          <Sparkle className="doodle-drift size-full" />
        </ScrollShape>
        <PlusGrid className="absolute bottom-10 left-[3%] hidden size-12 text-foreground/10 xl:block" />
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

      <ScrollStagger gap={0.18} className="relative mt-14">
        <motion.div ref={frameRef} style={{ scale }} className="relative">
          <span
            aria-hidden="true"
            className="absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-4xl border-2 border-[#FF8A5C]"
          />

          <BrowserFrame url={frameUrl} className="relative">
            <div className="relative bg-background px-5 py-9 md:px-8 md:py-11">
              <motion.span
                aria-hidden="true"
                style={{ scaleX: progress }}
                className="absolute inset-x-0 top-0 h-0.5 origin-left bg-[#FF8A5C]"
              />
              <motion.span
                aria-hidden="true"
                style={{ scaleY: progress }}
                className="absolute inset-y-6 left-0 hidden w-px origin-top bg-primary/40 md:block"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-8 left-1 hidden flex-col justify-between md:flex"
              >
                {[0, 1, 2, 3, 4, 5, 6].map((tick) => (
                  <span key={tick} className="block h-px w-2.5 bg-primary/30" />
                ))}
              </div>
              <motion.div
                aria-hidden="true"
                style={{ opacity: gridOpacity }}
                className="pointer-events-none absolute inset-0 hidden md:flex"
              >
                {[0, 1, 2, 3].map((column) => (
                  <span
                    key={column}
                    className="flex-1 border-r border-primary/10 last:border-r-0"
                  />
                ))}
              </motion.div>

              <div className="relative space-y-9">
                <Block
                  index={blockTags[0].index}
                  label={blockTags[0].label}
                  note={blockNotes[0]}
                  variants={blockVariants}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-sm font-semibold tracking-tight">
                      {brandName}
                    </span>
                    <span className="hidden items-center gap-5 text-xs text-muted-foreground sm:flex">
                      {navLinks.map((link) => (
                        <span key={link}>{link}</span>
                      ))}
                    </span>
                    <span
                      aria-hidden="true"
                      className="flex flex-col gap-[3px] sm:hidden"
                    >
                      <span className="block h-px w-4 bg-foreground" />
                      <span className="block h-px w-4 bg-foreground" />
                      <span className="block h-px w-4 bg-foreground" />
                    </span>
                    <span className="shrink-0 rounded-full bg-foreground px-3 py-1 text-xs font-medium text-background">
                      {enquireLabel}
                    </span>
                  </div>
                </Block>

                <Block
                  index={blockTags[1].index}
                  label={blockTags[1].label}
                  note={blockNotes[1]}
                  variants={blockVariants}
                >
                  <p className="max-w-sm text-2xl leading-[1.1] font-semibold tracking-tight md:text-4xl">
                    {heroLine}
                  </p>
                  <div aria-hidden="true" className="mt-5 space-y-2">
                    <span className="block h-2 w-72 max-w-full rounded-full bg-muted" />
                    <span className="block h-2 w-52 max-w-full rounded-full bg-muted" />
                  </div>
                </Block>

                <Block
                  index={blockTags[2].index}
                  label={blockTags[2].label}
                  note={blockNotes[2]}
                  variants={blockVariants}
                >
                  <div className="flex flex-wrap gap-2">
                    <span className="rounded-full bg-foreground px-4 py-1.5 text-xs font-medium text-background">
                      {primaryCta}
                    </span>
                    <span className="rounded-full border border-border px-4 py-1.5 text-xs font-medium">
                      {secondaryCta}
                    </span>
                  </div>
                </Block>

                <Block
                  index={blockTags[3].index}
                  label={blockTags[3].label}
                  note={blockNotes[3]}
                  variants={blockVariants}
                >
                  <ul className="grid gap-4 sm:grid-cols-3">
                    {cardNotes.map((note) => (
                      <li key={note}>
                        <span className="block h-28 w-full rounded-md bg-muted sm:aspect-3/2 sm:h-auto animate-pulse" />
                        <span className="mt-2.5 block text-xs leading-snug text-muted-foreground">
                          {note}
                        </span>
                      </li>
                    ))}
                  </ul>
                </Block>
              </div>
            </div>
          </BrowserFrame>

          <motion.span
            variants={stickerVariants}
            className="absolute -top-5 right-7 z-10 flex -rotate-1 items-center gap-1.5 rounded-full border-2 border-[#132B3F] bg-[#FFD84D] px-3 py-1 font-mono text-[10px] font-extrabold tracking-[0.16em] text-[#132B3F] uppercase shadow-lg"
          >
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-[#FF8A5C]"
            />
            {liveBadge}
          </motion.span>

          <motion.div
            variants={stickerVariants}
            className="absolute -bottom-7 left-4 hidden -rotate-1 rounded-2xl border-2 border-dashed border-[#132B3F] bg-[#FFF4DE] px-5 py-3.5 shadow-xl md:block"
          >
            <p className="font-mono text-[0.6rem] font-extrabold tracking-[0.18em] text-[#132B3F]/60 uppercase">
              {buildSheetLabel}
            </p>
            <ul className="mt-1.5 flex items-center gap-3">
              {blueprintFacts.map(({ value, label }, index) => (
                <li key={label} className="flex items-center gap-3">
                  {index > 0 && (
                    <span
                      aria-hidden="true"
                      className="size-1 rounded-full bg-[#FF8A5C]"
                    />
                  )}
                  <span className="flex items-baseline gap-1">
                    <span className="font-mono text-sm font-extrabold text-[#132B3F]">
                      {value}
                    </span>
                    <span className="font-mono text-[0.6rem] font-semibold tracking-[0.14em] text-[#132B3F]/70 uppercase">
                      {label}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-3 -right-3 hidden size-8 rotate-180 text-[#FF8A5C] sm:block"
          >
            <CropMarks className="size-full" />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-3 -left-3 hidden size-8 text-[#FF8A5C] sm:block"
          >
            <CropMarks className="size-full" />
          </div>
        </motion.div>
      </ScrollStagger>
    </section>
  );
}
