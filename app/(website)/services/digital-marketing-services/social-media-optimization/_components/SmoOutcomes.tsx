"use client";

import type { IconType } from "react-icons";
import {
  FaChartLine,
  FaHashtag,
  FaHeart,
  FaStar,
  FaSyncAlt,
} from "react-icons/fa";
import CountUp from "@/app/(website)/_components/CountUp";
import {
  DoodleLayer,
  Sparkle,
  Star,
} from "@/app/(website)/_components/Doodles";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import { OUTCOMES } from "@/lib/constant/social-media-optimization";
import { cn } from "@/lib/utils";

const ICONS: Record<string, IconType> = {
  hashtag: FaHashtag,
  heart: FaHeart,
  chart: FaChartLine,
  sync: FaSyncAlt,
};

/* die-cut shapes + palettes, cycled over the 4 badges */
const SHAPES = [
  {
    shell: "rounded-3xl",
    tilt: "-rotate-2",
    face: "bg-[#FF8A5C] text-white",
    glyph: "bg-white/25 text-white",
    metric: "text-white",
  },
  {
    shell: "rounded-[2.5rem_2.5rem_2.5rem_0.75rem]",
    tilt: "rotate-2",
    face: "bg-[#FFD84D] text-[#132B3F]",
    glyph: "bg-[#132B3F]/15 text-[#132B3F]",
    metric: "text-[#132B3F]",
  },
  {
    shell: "rounded-3xl",
    tilt: "rotate-1",
    face: "bg-[#132B3F] text-[#FFF4DE]",
    glyph: "bg-[#FFF4DE]/15 text-[#FFD84D]",
    metric: "text-[#FFD84D]",
  },
  {
    shell: "rounded-[0.75rem_3rem_0.75rem_3rem]",
    tilt: "-rotate-3",
    face: "bg-[#FFF4DE] text-[#132B3F] border-2 border-dashed border-[#132B3F]/30",
    glyph: "bg-[#FF8A5C]/15 text-[#FF8A5C]",
    metric: "text-[#FF8A5C]",
  },
];

const METRIC_LABEL = [
  "brand reach",
  "engagement rate",
  "monthly clicks",
  "return on spend",
];

export type SmoOutcomesData = {
  eyebrow: string;
  heading: string;
  outcomes: typeof OUTCOMES;
  metricLabels: typeof METRIC_LABEL;
  footnote: string;
};

export const DEFAULT_DATA: SmoOutcomesData = {
  eyebrow: "what you get with SMO",
  heading: "What you get with SMO",
  outcomes: OUTCOMES,
  metricLabels: METRIC_LABEL,
  footnote:
    "Decorative metrics - your numbers get their own sticker after the first report.",
};

export default function SmoOutcomes({
  data = DEFAULT_DATA,
}: {
  data?: SmoOutcomesData;
}) {
  const { eyebrow, heading, outcomes, metricLabels, footnote } = data;
  return (
    <section className="relative overflow-hidden border-t py-16 md:px-10 md:py-20 bg-[#FFFDF8]">
      <DoodleLayer>
        <Sparkle
          aria-hidden="true"
          className="absolute top-12 right-[6%] hidden size-11 text-[#FF8A5C]/20 lg:block"
        />
        <Star
          aria-hidden="true"
          className="absolute bottom-10 left-[8%] hidden size-10 text-[#FFD84D]/25 lg:block"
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
        </ScrollStaggerItem>

        <ScrollStaggerItem y={26}>
          <div className="relative mt-10 ">
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-[2rem] border-2 border-dashed border-[#132B3F]/15 bg-linear-to-br from-white/70 to-[#FFF4DE]/40 backdrop-blur-xs"
            />

            <div className="relative grid gap-7 p-7 sm:grid-cols-2 md:gap-9 md:p-10">
              {outcomes.map(({ title, description, metric, icon }, index) => {
                const shape = SHAPES[index % SHAPES.length];
                const Icon = ICONS[icon] ?? FaStar;
                return (
                  <article
                    key={title}
                    className={cn(
                      "group relative flex flex-col items-center px-6 pt-7 pb-6 text-center shadow-[0_14px_30px_-16px_rgba(19,43,63,0.4)] transition-all duration-300 hover:-translate-y-1.5 hover:rotate-0 hover:shadow-[0_22px_40px_-18px_rgba(19,43,63,0.5)] motion-reduce:transition-none",
                      shape.shell,
                      shape.tilt,
                      shape.face,
                    )}
                  >
                    {/* perforated die-cut edge */}
                    <span
                      aria-hidden="true"
                      className="absolute inset-1.5 rounded-[inherit] border border-dashed border-current opacity-25"
                    />

                    <span
                      aria-hidden="true"
                      className={cn(
                        "relative flex size-12 items-center justify-center rounded-2xl text-xl",
                        shape.glyph,
                      )}
                    >
                      <Icon />
                    </span>

                    <span
                      className={cn(
                        "relative mt-3 text-3xl font-black tracking-tight tabular-nums md:text-4xl",
                        shape.metric,
                      )}
                    >
                      <CountUp
                        value={metric}
                        duration={1.4}
                        delay={index * 0.1}
                      />
                    </span>
                    <span
                      aria-hidden="true"
                      className="relative mt-0.5 text-[0.6rem] font-extrabold tracking-[0.18em] uppercase opacity-70"
                    >
                      {metricLabels[index % metricLabels.length]}
                    </span>

                    <h3 className="relative mt-3.5 text-base leading-snug font-bold tracking-tight">
                      {title}
                    </h3>
                    <p className="relative mt-1.5 text-sm leading-relaxed opacity-80">
                      {description}
                    </p>

                    {/* peel corner */}
                    <span
                      aria-hidden="true"
                      className="absolute right-3 bottom-3 size-5 rounded-tl-md bg-black/10 [clip-path:polygon(100%_0,100%_100%,0_100%)] transition-opacity duration-300 opacity-0 group-hover:opacity-100 motion-reduce:transition-none"
                    />
                  </article>
                );
              })}
            </div>
          </div>
        </ScrollStaggerItem>

        <ScrollStaggerItem y={18}>
          <p className="mt-5 text-center text-xs text-muted-foreground">
            {footnote}
          </p>
        </ScrollStaggerItem>
      </ScrollStagger>
    </section>
  );
}
