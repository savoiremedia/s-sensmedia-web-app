"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import {
  FaBullhorn,
  FaChartLine,
  FaClipboardList,
  FaStar,
  FaUsers,
} from "react-icons/fa";
import {
  DoodleLayer,
  Sparkle,
  Star,
  Target,
} from "@/app/(website)/_components/Doodles";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import { DELIVERABLES } from "@/lib/constant/paid-advertising";
import { cn } from "@/lib/utils";

const ICONS: Record<string, React.ElementType> = {
  Managed: FaUsers,
  Planned: FaClipboardList,
  Targeted: FaChartLine,
  Designed: FaBullhorn,
  Optimising: FaStar,
};

const PHASE_CHIP: Record<string, string> = {
  Managed: "bg-[#FF8A5C]/15 text-[#FF8A5C] border-[#FF8A5C]/40",
  Planned: "bg-[#FFF4DE]/30 text-[#132B3F] border-[#132B3F]/30",
  Targeted: "bg-[#FFD84D]/35 text-[#132B3F] border-[#FFD84D]/50",
  Designed: "bg-[#FF8A5C]/20 text-[#FF8A5C] border-[#FF8A5C]/50",
  Optimising: "bg-[#132B3F]/15 text-[#132B3F] border-[#132B3F]/40",
};

/* hand-drawn leader line that draws in on scroll-in */
function LeaderLine({ delay }: { delay: number }) {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.7 });
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!inView) return;
    const path = ref.current?.querySelector("path");
    if (!path) return;
    if (reduced) {
      path.style.strokeDashoffset = "0";
      return;
    }
    const length = path.getTotalLength();
    path.style.strokeDasharray = `${length} ${length}`;
    path.style.strokeDashoffset = `${length}`;
    const controls = animate(
      path,
      { strokeDashoffset: 0 },
      {
        duration: 0.6,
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
      viewBox="0 0 48 24"
      preserveAspectRatio="none"
      className="absolute -left-6 top-1/2 -translate-y-1/2 w-6 h-4 text-[#132B3F]/35 opacity-60"
    >
      <path
        d="M42 12 Q24 12 12 14 Q2 16 0 14"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        style={{ strokeDashoffset: reduced ? 0 : 200 }}
      />
    </svg>
  );
}

function PhaseIcon({ phase }: { phase: string }) {
  const Comp =
    ICONS[phase as keyof typeof ICONS] ?? (FaStar as React.ElementType);
  return (
    <Comp
      aria-hidden="true"
      className="size-4 text-[#132B3F]/50"
      style={{ display: "inline-block" }}
    />
  );
}

export type CampaignDeliverablesData = {
  heading: string;
  description: string;
  scaleLabel: string;
  specLabel: string;
  specCode: string;
  deliverables: typeof DELIVERABLES;
  specChipLabel: string;
  stampLabel: string;
  stampNote: string;
};

export const DEFAULT_DATA: CampaignDeliverablesData = {
  heading: "Campaign specification",
  description:
    "Every line below is built into every paid campaign we run — drawn up front, issued once, executed in full.",
  scaleLabel: "SCALE 1 : 1",
  specLabel: "SPECIFICATION",
  specCode: "R·A",
  deliverables: DELIVERABLES,
  specChipLabel: "spec'd",
  stampLabel: "ISSUED",
  stampNote: "rev a · approved for build",
};

export default function CampaignDeliverables({
  data = DEFAULT_DATA,
}: {
  data?: CampaignDeliverablesData;
}) {
  const {
    heading,
    description,
    scaleLabel,
    specLabel,
    specCode,
    deliverables,
    specChipLabel,
    stampLabel,
    stampNote,
  } = data;
  const wrapperRef = useRef<HTMLDivElement>(null);
  const inView = useInView(wrapperRef, { once: true, amount: 0.2 });

  return (
    <section
      className="relative overflow-hidden border-t py-16 md:px-10 md:py-24 bg-[#FFF4DE]"
      aria-label="Campaign specification"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 mask-[radial-gradient(circle_at_50%_50%,black_70%,transparent_90%)] -webkit-[mask-image:radial-gradient(circle_at_50%_50%,black_70%,transparent_90%)]"
        style={{
          backgroundImage:
            "linear-gradient(#132B3F/15 1px, transparent 1px), linear-gradient(90deg, #132B3F/15 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <DoodleLayer>
        <Star
          aria-hidden="true"
          className="absolute top-10 left-[6%] hidden size-14 text-[#FFD84D]/20 lg:block rotate-12"
        />
        <Target
          aria-hidden="true"
          className="absolute bottom-10 right-[6%] hidden size-12 text-[#FF8A5C]/20 lg:block"
        />
        <Sparkle
          aria-hidden="true"
          className="absolute top-1/2 left-[50%] -translate-x-1/2 hidden size-8 text-[#FF8A5C]/25 lg:block animate-pulse motion-reduce:animate-none"
        />
      </DoodleLayer>

      <ScrollStagger className="relative  px-4 md:px-0">
        <ScrollStaggerItem y={20}>
          <h2 className="text-[clamp(1.75rem,4vw,3rem)] leading-tight font-black tracking-tighter text-[#132B3F]">
            {heading}
          </h2>
          <p className="mt-3 max-w-[48ch] text-[#132B3F]/55 leading-relaxed md:text-lg">
            {description}
          </p>
        </ScrollStaggerItem>

        <ScrollStaggerItem y={24}>
          <div
            ref={wrapperRef}
            className={cn(
              "relative mt-10 border-2 border-[#132B3F]/20 bg-white px-7 md:px-10 py-8 md:py-12 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.15)]",
              inView && "is-blueprinting",
            )}
          >
            <div
              aria-hidden="true"
              className="absolute top-2 md:top-5 left-2 md:left-7 flex items-center gap-1 text-[0.55rem] font-extrabold tracking-wider uppercase text-[#132B3F]/35"
            >
              <span className="h-px flex-1 border-t border-[#132B3F]/25" />
              <span>{scaleLabel}</span>
              <span className="h-px flex-1 border-t border-[#132B3F]/25" />
            </div>

            <div
              aria-hidden="true"
              className="absolute top-0 md:top-3 right-2 md:right-7 flex items-center gap-1 text-right"
            >
              <span className="text-[0.55rem] font-extrabold tracking-wider uppercase text-[#132B3F]/35">
                {specLabel}
              </span>
              <span className="text-[1.1rem] font-black tracking-tight text-[#132B3F]/50">
                {specCode}
              </span>
            </div>

            <ul className="space-y-6 md:space-y-8">
              {deliverables.map(({ title, description, sku, phase }, index) => (
                <li
                  key={sku}
                  className={cn(
                    "spec-row relative group flex items-start gap-4",
                    inView && "animate-in",
                  )}
                  style={{ animationDelay: `${0.35 + index * 0.15}s` }}
                >
                  {/* leader line */}
                  <LeaderLine delay={0.3 + index * 0.12} />

                  <div className="flex-1 border border-[#132B3F]/15 rounded-xl bg-[#FFF4DE]/40 px-5 py-4 shadow-sm transition-all duration-300 group-hover:border-[#FF8A5C]/40 group-hover:bg-[#FFF4DE]/60 motion-reduce:transition-none">
                    <div className="flex flex-wrap items-baseline gap-2 mb-2">
                      <span className="text-[0.6rem] font-extrabold tracking-wider text-[#132B3F]/40 uppercase">
                        {sku}
                      </span>
                      <span
                        className={cn(
                          "inline-flex items-center rounded-md border px-2 py-0.5 text-[0.6rem] font-extrabold tracking-wider uppercase",
                          PHASE_CHIP[phase],
                        )}
                      >
                        {phase}
                      </span>
                    </div>
                    <h3 className="text-base font-bold leading-tight tracking-tight text-[#132B3F] group-hover:text-[#FF8A5C] transition-colors duration-300 motion-reduce:transition-none">
                      {title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#132B3F]/55">
                      {description}
                    </p>
                    <div className="mt-4 flex w-fit items-center gap-1.5 rounded-full border border-[#132B3F]/20 bg-[#FFF4DE]/30 px-3 py-1.5">
                      <PhaseIcon phase={phase} />
                      <span className="text-[0.55rem] font-bold tracking-wider text-[#132B3F]/40 uppercase">
                        {specChipLabel}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            {/* revision stamp - bottom right */}
            <div
              aria-hidden="true"
              className="absolute right-7 bottom-3 flex flex-col items-end gap-4"
            >
              <div
                className={cn(
                  "relative inline-flex -rotate-6 items-center gap-1 rounded-md border-[2px] border-double border-[#FF8A5C]/70 px-4 py-2 text-[#FF8A5C]/90 font-black tracking-[0.2em] uppercase shadow-[0_0_0_4px_rgba(255,138,92,0.25)]",
                  inView && "stamp-in",
                )}
              >
                {stampLabel}
              </div>
              <span className="text-[0.6rem] font-extrabold tracking-wider text-[#132B3F]/35 uppercase">
                {stampNote}
              </span>
            </div>

            {/* bottom-left border tick marks */}
            <div
              aria-hidden="true"
              className="absolute left-7 bottom-3 flex flex-col gap-1"
            >
              {[0, 1, 2, 3].map((i) => (
                <span
                  key={i}
                  className="h-0.5 w-4 rounded bg-[#132B3F]/25"
                  style={{ animationDelay: `${0.5 + i * 0.08}s` }}
                />
              ))}
            </div>
          </div>
        </ScrollStaggerItem>
      </ScrollStagger>
    </section>
  );
}
