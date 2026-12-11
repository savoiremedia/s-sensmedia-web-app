"use client";

import {
  DoodleLayer,
  Orbit,
  PlusGrid,
  Sparkle,
  Squiggle,
} from "@/app/(website)/_components/Doodles";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import ScrollShape from "@/components/ScrollShape";
import { WHY_CHOOSE } from "@/lib/constant/graphic-designing";

const SPROCKETS = Array.from({ length: 12 }, (_, i) => `sprocket-${i}`);

export type WhyChoosePaneData = {
  heading: string;
  description: string;
  frameLabel: string;
  whyChoose: typeof WHY_CHOOSE;
};

export const DEFAULT_DATA: WhyChoosePaneData = {
  heading: "Why choose S-Sense Media",
  description: "Pretty is the floor. These are the outcomes we design for.",
  frameLabel: "Frame",
  whyChoose: WHY_CHOOSE,
};

export default function WhyChoosePane({
  data = DEFAULT_DATA,
}: {
  data?: WhyChoosePaneData;
}) {
  const { heading, description, frameLabel, whyChoose } = data;
  return (
    <section
      className="relative overflow-hidden border-t py-16 md:px-10 md:py-20"
      aria-label="Why choose S-Sense Media"
    >
      <DoodleLayer>
        <Sparkle
          aria-hidden="true"
          className="doodle-drift absolute top-12 right-[8%] hidden size-4 text-[#FF8A5C]/50 md:block"
        />
        <ScrollShape
          rotate={-40}
          drift={0.05}
          className="absolute bottom-16 left-[4%] hidden size-4 text-[#FFD84D]/70 md:block"
        >
          <Sparkle className="size-full" />
        </ScrollShape>
        <Orbit className="doodle-drift absolute top-1/2 -right-6 hidden size-24 text-[#132B3F]/8 lg:block" />
        <PlusGrid className="absolute bottom-10 left-[16%] hidden size-12 text-[#132B3F]/8 xl:block" />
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
          {whyChoose.map(({ title, description }, index) => (
            <ScrollStaggerItem
              key={title}
              y={24}
              className={`border-b border-border ${
                index % 2 === 0 ? "md:border-r md:border-border" : ""
              }`}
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
