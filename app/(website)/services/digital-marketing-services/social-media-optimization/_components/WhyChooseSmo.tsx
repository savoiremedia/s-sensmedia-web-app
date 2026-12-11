"use client";

import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { DoodleLayer, Star } from "@/app/(website)/_components/Doodles";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import {
  PLANNING_IMAGE,
  WHY_CHOOSE,
} from "@/lib/constant/social-media-optimization";
import { cn } from "@/lib/utils";

/* hand-drawn tick — animated stroke via useInView + animate (not whileInView) */
function DrawnCheck({ delay }: { delay: number }) {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.8 });
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!inView) return;
    const path = ref.current?.querySelector("path");
    if (!path) return;
    if (reduced) {
      path.style.strokeDashoffset = "0";
      return;
    }
    const controls = animate(
      path,
      { strokeDashoffset: 0 },
      {
        duration: 0.45,
        delay,
        ease: [0.22, 1, 0.36, 1],
      },
    );
    return () => controls.stop();
  }, [inView, reduced, delay]);

  return (
    <svg
      ref={ref}
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="size-4 shrink-0"
      fill="none"
    >
      <path
        d="M4 13 C7 15, 9 18, 10 20 C13 12, 17 6, 21 3"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ strokeDasharray: 40, strokeDashoffset: reduced ? 0 : 40 }}
      />
    </svg>
  );
}

/* fill bar that grows when the row scrolls in */
function LiftBar({ delay, index }: { delay: number; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.8 });
  const reduced = useReducedMotion();
  const target = [86, 72, 94, 78][index % 4];

  useEffect(() => {
    if (!inView) return;
    const el = ref.current?.querySelector<HTMLElement>("[data-fill]");
    if (!el) return;
    if (reduced) {
      el.style.width = `${target}%`;
      return;
    }
    const controls = animate(
      el,
      { width: `${target}%` },
      {
        duration: 0.9,
        delay,
        ease: [0.22, 1, 0.36, 1],
      },
    );
    return () => controls.stop();
  }, [inView, reduced, delay, target]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#132B3F]/10"
    >
      <div
        data-fill
        className="h-full rounded-full bg-linear-to-r from-[#FF8A5C] to-[#FFD84D]"
        style={{ width: reduced ? `${target}%` : "0%" }}
      />
    </div>
  );
}

export type WhyChooseSmoData = {
  eyebrow: string;
  heading: string;
  description: string;
  checklistTitle: string;
  countLabel: string;
  items: typeof WHY_CHOOSE;
  signOff: string;
  stamp: string;
  planningImage: typeof PLANNING_IMAGE;
  planningCaption: string;
  noteChip: string;
  noteHeading: string;
  noteBody: string;
  noteSteps: string[];
};

export const DEFAULT_DATA: WhyChooseSmoData = {
  eyebrow: "what we tune for you",
  heading: "Why choose S-Sense Media for SMO",
  description:
    "The best company in Ambernath for social media optimization — reach, engagement and conversions tuned weekly.",
  checklistTitle: "SMO checklist",
  countLabel: "tuning areas",
  items: WHY_CHOOSE,
  signOff: "signed off · S-Sense media",
  stamp: "audited",
  planningImage: PLANNING_IMAGE,
  planningCaption: "planning day",
  noteChip: "note to self",
  noteHeading:
    "Optimization isn't a one-off - it's a checklist we run every single week.",
  noteBody:
    "Every row above gets reviewed, measured, and adjusted - so the numbers on your report only ever move one direction.",
  noteSteps: ["Audit", "Tune", "Publish", "Report"],
};

export default function WhyChooseSmo({
  data = DEFAULT_DATA,
}: {
  data?: WhyChooseSmoData;
}) {
  const {
    eyebrow,
    heading,
    description,
    checklistTitle,
    countLabel,
    items,
    signOff,
    stamp,
    planningImage,
    planningCaption,
    noteChip,
    noteHeading,
    noteBody,
    noteSteps,
  } = data;
  const reduced = useReducedMotion();
  return (
    <section className="relative overflow-hidden border-t py-16 md:px-10 md:py-20 bg-white">
      <DoodleLayer>
        <Star
          aria-hidden="true"
          className="absolute top-10 left-[7%] hidden size-12 text-[#FFD84D]/25 lg:block"
        />
      </DoodleLayer>

      <ScrollStagger className="relative">
        <ScrollStaggerItem y={20}>
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-sm font-semibold text-muted-foreground">
              {eyebrow}
            </span>
          </div>
          <h2 className="mt-5 text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight">
            {heading}
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">
            {description}
          </p>
        </ScrollStaggerItem>

        <div className="mt-10 grid items-start gap-10 lg:grid-cols-12 lg:gap-x-14">
          <ScrollStaggerItem y={26} className="lg:col-span-7">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -top-5 left-1/2 z-10 h-10 w-36 -translate-x-1/2 rounded-b-xl rounded-t-md border-2 border-b-0 border-[#132B3F] bg-[#132B3F] shadow-md"
              >
                <div className="mx-auto mt-3 h-2 w-20 rounded-full bg-white/40" />
              </div>

              <div className="rounded-2xl border-2 border-[#132B3F]/12 bg-[#FFFDF8] px-6 pt-10 pb-7 shadow-[0_18px_40px_-20px_rgba(19,43,63,0.35)] md:px-8 md:pb-9">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-dashed border-[#132B3F]/20 pb-3.5">
                  <span className="text-[0.65rem] font-black tracking-[0.2em] text-[#132B3F] uppercase">
                    {checklistTitle}
                  </span>
                  <span className="text-[0.6rem] font-bold tracking-wider text-[#FF8A5C] uppercase">
                    {items.length} {countLabel}
                  </span>
                </div>

                <ul className="mt-5 space-y-5">
                  {items.map(({ title, description, lift }, index) => (
                    <li key={title} className="flex gap-3.5">
                      {/* checkbox */}
                      <span
                        aria-hidden="true"
                        className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-md border-2 border-[#132B3F]/30 bg-white text-[#FF8A5C]"
                      >
                        <DrawnCheck delay={0.2 + index * 0.18} />
                      </span>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                          <h3 className="text-base font-bold tracking-tight md:text-lg">
                            {title}
                          </h3>
                          <span
                            className={cn(
                              "inline-flex -rotate-1 items-center rounded-full border px-2 py-0.5 text-[0.6rem] font-extrabold tracking-wide uppercase",
                              index % 2 === 0
                                ? "border-[#FF8A5C]/40 bg-[#FF8A5C]/10 text-[#FF8A5C]"
                                : "border-[#FFD84D]/60 bg-[#FFD84D]/25 text-[#132B3F]",
                            )}
                          >
                            {lift}
                          </span>
                        </div>
                        <p className="mt-1 text-sm leading-relaxed text-muted-foreground md:text-base">
                          {description}
                        </p>
                        <LiftBar delay={0.35 + index * 0.18} index={index} />
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex items-center gap-2 border-t-2 border-dashed border-[#132B3F]/20 pt-4 text-[0.6rem] font-bold tracking-[0.16em] text-[#132B3F]/50 uppercase">
                  {signOff}
                  <motion.span
                    initial={
                      reduced
                        ? { opacity: 1, scale: 1, rotate: 0 }
                        : { opacity: 0, scale: 1.35, rotate: 2 }
                    }
                    whileInView={{ opacity: 1, scale: 1, rotate: -7 }}
                    viewport={{ once: true }}
                    transition={
                      reduced
                        ? { duration: 0 }
                        : {
                            duration: 0.35,
                            delay: 1.15,
                            ease: [0.34, 1.4, 0.64, 1],
                          }
                    }
                    aria-hidden="true"
                    className="ml-auto rotate-[-6deg] rounded border-2 border-double border-[#FF8A5C] px-2 py-0.5 text-[0.55rem] font-black text-[#FF8A5C]"
                  >
                    {stamp}
                  </motion.span>
                </div>
              </div>

              {/* taped polaroid of the planning photo */}
              <div className="absolute -right-3 -bottom-14 hidden w-40 rotate-3 lg:block xl:w-48">
                <div
                  aria-hidden="true"
                  className="absolute -top-3 left-1/2 z-10 h-6 w-20 -translate-x-1/2 -rotate-2 bg-[#FFD84D]/70 shadow-sm"
                />
                <div className="rounded-md bg-white p-2 pb-6 shadow-[0_14px_30px_-14px_rgba(19,43,63,0.45)]">
                  <div className="relative aspect-square overflow-hidden rounded-sm bg-muted">
                    <Image
                      src={planningImage.src}
                      alt={planningImage.alt}
                      fill
                      sizes="(max-width: 1024px) 40vw, 180px"
                      className="object-cover"
                    />
                  </div>
                  <p className="mt-1.5 text-center text-[0.55rem] font-bold tracking-wider text-[#132B3F]/50 uppercase">
                    {planningCaption}
                  </p>
                </div>
              </div>
            </div>
          </ScrollStaggerItem>

          <ScrollStaggerItem y={22} className="lg:col-span-5">
            <div className="rounded-2xl border-2 border-dashed border-[#132B3F]/20 bg-[#FFF4DE]/60 p-6 md:p-7">
              <span
                aria-hidden="true"
                className="inline-flex rotate-2 rounded-full bg-[#FFD84D] px-3 py-1 text-[0.6rem] font-extrabold tracking-[0.14em] text-[#132B3F] uppercase shadow-sm"
              >
                {noteChip}
              </span>
              <p className="mt-4 text-lg leading-snug font-semibold tracking-tight text-[#132B3F] md:text-xl">
                {noteHeading}
              </p>
              <div className="mt-5 space-y-3 border-t border-dashed border-[#132B3F]/25 pt-4">
                <p className="text-sm leading-relaxed text-[#132B3F]/70">
                  {noteBody}
                </p>
                <div className="flex flex-wrap  gap-2 pt-1">
                  {noteSteps.map((step, i) => (
                    <span
                      key={step}
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[0.65rem] font-extrabold tracking-wide uppercase",
                        i % 2 === 0
                          ? "border-[#FF8A5C]/40 bg-[#FF8A5C]/10 text-[#FF8A5C]"
                          : "border-[#132B3F]/20 bg-white text-[#132B3F]",
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className="size-1.5 rounded-full bg-current opacity-60"
                      />
                      {step}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </ScrollStaggerItem>
        </div>
      </ScrollStagger>
    </section>
  );
}
