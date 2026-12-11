"use client";

import {
  DoodleLayer,
  Megaphone,
  Star,
} from "@/app/(website)/_components/Doodles";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import { CLAIMS } from "@/lib/constant/paid-advertising";

const ACCENTS = [
  {
    chip: "bg-[#FF8A5C]/10 text-[#FF8A5C] border-[#FF8A5C]/30",
    bar: "#FF8A5C",
    delta: "text-[#FF8A5C]",
  },
  {
    chip: "bg-[#132B3F]/8 text-[#132B3F] border-[#132B3F]/25",
    bar: "#132B3F",
    delta: "text-[#132B3F]",
  },
  {
    chip: "bg-green-500/8 text-green-500 border-green-500/40",
    bar: "#E8A800",
    delta: "text-[#B8860B]",
  },
];

/* decorative sparkline paths — no real data */
const SPARKS = [
  "M0,28 L18,24 L36,26 L54,17 L72,19 L90,10 L108,12 L126,4 L144,6 L162,2",
  "M0,26 L18,27 L36,21 L54,23 L72,15 L90,17 L108,9 L126,11 L144,5 L162,3",
  "M0,30 L18,25 L36,26 L54,20 L72,14 L90,16 L90,16 L108,11 L126,6 L144,8 L162,2",
];

export type WhyChooseClaimsData = {
  eyebrow: string;
  kicker: string;
  heading: string;
  description: string;
  claims: typeof CLAIMS;
};

export const DEFAULT_DATA: WhyChooseClaimsData = {
  eyebrow: "Why us",
  kicker: "performance snapshot",
  heading: "Why choose S-Sense Media",
  description:
    "The best company in Ambernath for paid advertising — performance snapshots, not promises.",
  claims: CLAIMS,
};

export default function WhyChooseClaims({
  data = DEFAULT_DATA,
}: {
  data?: WhyChooseClaimsData;
}) {
  const { eyebrow, kicker, heading, description, claims } = data;
  return (
    <section className="relative overflow-hidden border-t py-16 md:px-10 md:py-20 bg-white">
      <DoodleLayer>
        <Star
          aria-hidden="true"
          className="absolute top-10 left-[8%] hidden size-12 text-[#FFD84D]/15 lg:block"
        />
        <Megaphone
          aria-hidden="true"
          className="absolute bottom-8 right-[8%] hidden size-10 text-[#FF8A5C]/15 lg:block rotate-12"
        />
      </DoodleLayer>
      <ScrollStagger className="relative">
        <ScrollStaggerItem y={20}>
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex -rotate-1 items-center gap-2 rounded-full bg-[#FF8A5C] px-3 py-1.5 text-[0.65rem] font-extrabold tracking-[0.18em] text-white uppercase shadow-md">
              <Star aria-hidden="true" className="size-3" /> {eyebrow}
            </span>
            <span className="text-sm font-semibold text-muted-foreground">
              {kicker}
            </span>
          </div>
          <h2 className="mt-5 text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight">
            {heading}
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">
            {description}
          </p>
        </ScrollStaggerItem>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {claims.map(({ title, description, status, kpi, delta }, i) => {
            const accent = ACCENTS[i % ACCENTS.length];
            return (
              <ScrollStaggerItem key={title} y={22}>
                <article
                  className={`group flex h-full flex-col overflow-hidden rounded-3xl border-2 border-[#132B3F]/10 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#FF8A5C]/40 hover:shadow-lg motion-reduce:transition-none ${
                    i === 1 ? "md:mt-8" : i === 2 ? "md:mt-4" : ""
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[0.6rem] font-extrabold uppercase tracking-wider ${accent.chip}`}
                    >
                      <span
                        aria-hidden="true"
                        className="size-1.5 animate-pulse rounded-full bg-current motion-reduce:animate-none"
                      />
                      {status}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-1 flex-col gap-2">
                    <h3 className="text-lg font-bold leading-snug tracking-tight">
                      {title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {description}
                    </p>
                  </div>

                  <div className="mt-5 rounded-2xl bg-[#FFFDF8] p-4 ring-1 ring-[#132B3F]/10">
                    <div className="flex items-baseline justify-between gap-2">
                      <span
                        className={`text-3xl font-black tracking-tight tabular-nums ${accent.delta}`}
                      >
                        {kpi}
                      </span>
                      <span className="text-[0.6rem] font-extrabold uppercase tracking-[0.14em] text-muted-foreground">
                        {delta}
                      </span>
                    </div>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 162 32"
                      className="mt-2 h-8 w-full"
                      preserveAspectRatio="none"
                    >
                      <path
                        d={SPARKS[i % SPARKS.length]}
                        fill="none"
                        stroke={accent.bar}
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="opacity-80 [stroke-dasharray:240] [stroke-dashoffset:240] [animation:dash_1.2s_ease-out_0.3s_forwards] motion-reduce:[stroke-dashoffset:0] motion-reduce:[animation:none]"
                      />
                    </svg>
                  </div>
                </article>
              </ScrollStaggerItem>
            );
          })}
        </div>
      </ScrollStagger>
    </section>
  );
}
