"use client";

import {
  DoodleLayer,
  Halftone,
  Orbit,
  PlusGrid,
  Sparkle,
  Squiggle,
} from "@/app/(website)/_components/Doodles";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import ScrollShape from "@/components/ScrollShape";
import { WHY_AFFILIATE } from "@/lib/constant/affiliate-marketing";

const SPROCKETS = Array.from({ length: 12 }, (_, i) => `sprocket-${i}`);

export type WhyAffiliateData = {
  heading: string;
  description: string;
  frameLabel: string;
  whyAffiliate: typeof WHY_AFFILIATE;
};

export const DEFAULT_DATA: WhyAffiliateData = {
  heading: "Why affiliate marketing works",
  description:
    "The model, honestly: reach and revenue without the usual spend.",
  frameLabel: "Frame",
  whyAffiliate: WHY_AFFILIATE,
};

export default function WhyAffiliate({
  data = DEFAULT_DATA,
}: {
  data?: WhyAffiliateData;
}) {
  const { heading, description, frameLabel, whyAffiliate } = data;
  return (
    <section
      className="relative overflow-hidden md:bg-[#FFF4DE] border-t py-16 md:px-10 md:py-20"
      aria-label="Why affiliate marketing works"
    >
      <DoodleLayer>
        <Halftone className="absolute top-10 left-[5%] hidden size-14 text-[#132B3F]/8 lg:block" />
        <Orbit className="doodle-drift absolute bottom-8 right-[6%] hidden size-24 text-primary/15 lg:block" />
        <PlusGrid className="absolute top-1/2 left-[3%] hidden size-12 text-[#FF8A5C]/15 xl:block" />
        <ScrollShape
          rotate={28}
          drift={0.06}
          className="absolute top-1/4 right-[5%] hidden size-5 text-[#FF8A5C]/60 md:block"
        >
          <Sparkle className="size-full" />
        </ScrollShape>
      </DoodleLayer>

      <ScrollStagger className="relative">
        <ScrollStaggerItem y={20}>
          <div className="grid gap-6 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-black tracking-tight text-balance">
                {heading}
              </h2>
              <Squiggle
                aria-hidden="true"
                className="mt-4 w-40 text-[#FF8A5C]"
              />
            </div>
            <p className="max-w-[42ch] leading-relaxed text-muted-foreground md:col-span-5">
              {description}
            </p>
          </div>
        </ScrollStaggerItem>

        <div className="mt-14 grid border-t border-border md:grid-cols-2">
          {whyAffiliate.map(({ title, description }, index) => (
            <ScrollStaggerItem
              key={title}
              y={24}
              className={
                index % 2 === 0
                  ? "border-b border-border md:border-r md:border-border"
                  : "border-b border-border"
              }
            >
              <article
                className={`group relative py-9 md:py-10 ${
                  index % 2 === 0 ? "md:pr-10" : "md:pl-10"
                }`}
              >
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-[clamp(1.75rem,3.5vw,2.5rem)] leading-none font-black tracking-tighter text-foreground/20 transition-colors duration-500 group-hover:text-[#FF8A5C] motion-reduce:transition-none">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[0.62rem] font-bold tracking-[0.16em] text-muted-foreground/50 uppercase">
                    {frameLabel} {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-bold tracking-tight text-foreground md:text-2xl">
                  {title}
                </h3>
                <p className="mt-2 max-w-[46ch] leading-relaxed text-muted-foreground">
                  {description}
                </p>

                <span
                  aria-hidden="true"
                  className="mt-7 flex h-2 gap-1.5 opacity-40"
                >
                  {SPROCKETS.map((sprocket) => (
                    <span
                      key={sprocket}
                      className="h-1 w-3 shrink-0 rounded-[1px] bg-foreground transition-colors duration-500 group-hover:bg-[#FF8A5C] motion-reduce:transition-none"
                    />
                  ))}
                </span>
              </article>
            </ScrollStaggerItem>
          ))}
        </div>
      </ScrollStagger>
    </section>
  );
}
