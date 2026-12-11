"use client";

import {
  Cart,
  DoodleLayer,
  Funnel,
  PriceTag,
  Sparkle,
  Squiggle,
} from "@/app/(website)/_components/Doodles";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import { FUNNEL } from "@/lib/constant/ecommerce-marketing";

const WIDTHS = [
  "lg:max-w-full",
  "lg:max-w-[88%]",
  "lg:max-w-[74%]",
  "lg:max-w-[60%]",
];

export type StoreJourneyData = {
  heading: string;
  description: string;
  funnel: typeof FUNNEL;
};

export const DEFAULT_DATA: StoreJourneyData = {
  heading: "The journey from visitor to loyal buyer",
  description: "Every stage, handled — and every stage measured.",
  funnel: FUNNEL,
};

export default function StoreJourney({
  data = DEFAULT_DATA,
}: {
  data?: StoreJourneyData;
}) {
  const { heading, description, funnel } = data;
  return (
    <section className="relative overflow-hidden border-t py-16 md:px-10 md:py-20 bg-[#FFFDF8]">
      <DoodleLayer>
        <Funnel className="absolute top-[10%] right-[6%] hidden size-24 text-[#FF8A5C]/10 lg:block" />
        <Cart className="absolute bottom-10 left-[5%] hidden size-14 text-[#132B3F]/10 lg:block" />
        <PriceTag className="absolute top-6 left-[12%] hidden size-10 rotate-12 text-[#FFD84D]/20 lg:block" />
        <Sparkle
          aria-hidden="true"
          className="doodle-drift absolute bottom-16 right-[8%] hidden size-4 text-[#FF8A5C]/40 md:block"
        />
        <Squiggle
          aria-hidden="true"
          className="absolute bottom-6 left-[30%] w-40 text-[#132B3F]/10 hidden md:block"
        />
      </DoodleLayer>

      <ScrollStagger className="relative">
        <ScrollStaggerItem y={20}>
          <h2 className="mt-5 text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight text-balance">
            {heading}
          </h2>
          <Squiggle aria-hidden="true" className="mt-4 w-44 text-[#FF8A5C]" />
          <p className="mt-4 leading-relaxed text-muted-foreground max-w-[30ch]">
            {description}
          </p>
        </ScrollStaggerItem>

        <div className="mt-10 space-y-5">
          {funnel.map((stage, index) => (
            <ScrollStaggerItem key={stage.number} y={22}>
              <article
                className={`${WIDTHS[index]} relative mx-auto w-full rounded-3xl border-2 border-[#132B3F]/10 bg-white px-6 py-6 md:px-8 shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 hover:border-[#FD8A5C]/40 motion-reduce:transition-none`}
              >
                <span
                  aria-hidden="true"
                  className="absolute right-0 top-1/2 -translate-y-1/2 text-[5rem] font-black leading-none text-[#132B3F]/[0.06] pointer-events-none select-none"
                >
                  {stage.number}
                </span>

                <div className="relative grid items-baseline gap-3 md:grid-cols-[auto_1fr_2fr] md:gap-8">
                  <span className="flex items-center gap-2 text-sm font-extrabold tabular-nums tracking-[0.12em] text-[#FF8A5C]">
                    <PriceTag
                      aria-hidden="true"
                      className="size-4 text-[#FFD84D]"
                    />
                    {stage.number}
                  </span>
                  <h3 className="text-xl font-bold tracking-tight text-foreground md:text-2xl">
                    {stage.title}
                  </h3>
                  <p className="max-w-[54ch] leading-relaxed text-muted-foreground md:text-[0.95rem]">
                    {stage.description}
                  </p>
                </div>
              </article>
            </ScrollStaggerItem>
          ))}
        </div>
      </ScrollStagger>
    </section>
  );
}
