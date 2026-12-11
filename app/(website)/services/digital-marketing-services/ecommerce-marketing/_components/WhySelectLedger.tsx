"use client";

import Image from "next/image";
import {
  Cart,
  DoodleLayer,
  Halftone,
  Orbit,
  PlusGrid,
  PriceTag,
  Sparkle,
  Squiggle,
} from "@/app/(website)/_components/Doodles";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import {
  ROI_FEATURE,
  STORE_IMAGE,
  WHY_SELECT,
} from "@/lib/constant/ecommerce-marketing";

export type WhySelectLedgerData = {
  heading: string;
  whySelect: typeof WHY_SELECT;
  roiFeature: typeof ROI_FEATURE;
  chips: {
    measured: string;
    optimized: string;
    growing: string;
  };
  storeImage: typeof STORE_IMAGE;
  imageCaption: string;
};

export const DEFAULT_DATA: WhySelectLedgerData = {
  heading: "Why select S-Sense Media",
  whySelect: WHY_SELECT,
  roiFeature: ROI_FEATURE,
  chips: {
    measured: "Measured",
    optimized: "Optimized",
    growing: "Growing",
  },
  storeImage: STORE_IMAGE,
  imageCaption: "Store analytics",
};

export default function WhySelectLedger({
  data = DEFAULT_DATA,
}: {
  data?: WhySelectLedgerData;
}) {
  const { heading, whySelect, roiFeature, chips, storeImage, imageCaption } =
    data;
  return (
    <section className="relative overflow-hidden border-t py-16 md:px-10 md:py-20 md:bg-[#FFF4DE]">
      <DoodleLayer>
        <Halftone className="absolute top-10 left-[5%] hidden size-14 text-[#132B3F]/8 lg:block" />
        <Orbit className="doodle-drift absolute bottom-8 right-[6%] hidden size-24 text-[#FFD84D]/15 lg:block" />
        <PlusGrid className="absolute top-1/2 left-[3%] hidden size-12 text-[#FF8A5C]/15 xl:block" />
        <Cart
          aria-hidden="true"
          className="absolute bottom-16 left-[48%] hidden size-10 text-[#132B3F]/10 lg:block"
        />
        <PriceTag
          aria-hidden="true"
          className="absolute top-5 right-[8%] hidden size-10 rotate-12 text-[#FF8A5C]/15 lg:block"
        />
        <Sparkle
          aria-hidden="true"
          className="doodle-drift absolute top-1/3 right-[4%] hidden size-5 text-[#FFD84D]/50 md:block"
        />
      </DoodleLayer>

      <ScrollStagger className="relative">
        <ScrollStaggerItem y={20}>
          <h2 className="mt-5 text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight text-balance">
            {heading}
          </h2>
          <Squiggle aria-hidden="true" className="mt-4 w-44 text-[#FF8A5C]" />
        </ScrollStaggerItem>

        <div className="mt-10 grid items-start gap-10 lg:grid-cols-12 lg:gap-x-14">
          <div className="lg:col-span-7 grid gap-3">
            {whySelect.map(({ title, description }, index) => (
              <ScrollStaggerItem key={title} y={20}>
                <div className="group relative overflow-hidden rounded-3xl border-2 border-[#132B3F]/10 bg-[#FFFDF8] px-6 py-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#FF8A5C]/40 hover:shadow-lg motion-reduce:transition-none md:px-8">
                  <div className="absolute -top-2 -right-2 rotate-12">
                    <PriceTag
                      aria-hidden="true"
                      className={`size-10 ${index % 2 === 0 ? "text-[#FF8A5C]" : "text-[#FFD84D]"}`}
                    />
                  </div>

                  <div className="flex items-baseline gap-4">
                    <span className="text-2xl font-black text-[#132B3F]/10 tabular-nums leading-none">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-lg font-bold tracking-tight text-foreground transition-colors duration-300 group-hover:text-[#FF8A5C] md:text-xl">
                        {title}
                      </h3>
                      <p className="mt-2 leading-relaxed text-muted-foreground max-w-[48ch]">
                        {description}
                      </p>
                    </div>
                  </div>
                </div>
              </ScrollStaggerItem>
            ))}
          </div>

          <div className="grid gap-6 lg:col-span-5">
            <ScrollStaggerItem y={24}>
              <article className="relative overflow-hidden rounded-3xl bg-[#132B3F] px-6 py-8 text-[#FFF4DE] shadow-2xl md:px-8">
                <div
                  aria-hidden="true"
                  className="hero-dots hero-dots--light absolute inset-0 opacity-30"
                />
                <Cart
                  aria-hidden="true"
                  className="absolute top-4 right-4 size-20 text-[#FFF4DE]/10"
                />
                <h3 className="relative text-2xl font-bold tracking-tight md:text-3xl">
                  {roiFeature.title}
                </h3>
                <p className="relative mt-3 leading-relaxed text-[#FFF4DE]/75">
                  {roiFeature.description}
                </p>
                <div className="relative mt-6 flex flex-wrap gap-2">
                  <span className="inline-flex rotate-1 items-center rounded-full bg-[#FF8A5C] px-3 py-1 text-[0.65rem] font-extrabold tracking-[0.12em] text-white shadow-md">
                    {chips.measured}
                  </span>
                  <span className="inline-flex -rotate-1 items-center rounded-full bg-[#FFD84D] px-3 py-1 text-[0.65rem] font-extrabold tracking-[0.12em] text-[#132B3F] shadow-md">
                    {chips.optimized}
                  </span>
                  <span className="inline-flex rotate-[0.5deg] items-center rounded-full bg-[#FFF4DE]/10 px-3 py-1 text-[0.65rem] font-extrabold tracking-[0.12em] text-[#FFF4DE]">
                    {chips.growing}
                  </span>
                </div>
              </article>
            </ScrollStaggerItem>

            <ScrollStaggerItem y={28}>
              <div className="relative overflow-hidden rounded-3xl border-2 border-[#132B3F] shadow-2xl">
                <Image
                  src={storeImage.src}
                  alt={storeImage.alt}
                  width={800}
                  height={600}
                  className="aspect-[4/3] w-full object-cover"
                  sizes="(max-width: 1024px) 92vw, 40vw"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#132B3F]/30 to-transparent"
                />
                <div className="absolute bottom-4 left-4 inline-flex -rotate-2 items-center gap-2 rounded-full bg-[#FFF4DE] px-4 py-2 text-[0.65rem] font-extrabold tracking-[0.16em] text-[#132B3F] uppercase shadow-lg">
                  <PriceTag
                    aria-hidden="true"
                    className="size-3 text-[#FF8A5C]"
                  />
                  {imageCaption}
                </div>
                <PriceTag
                  aria-hidden="true"
                  className="absolute -top-3 -right-2 size-14 text-[#FFD84D] rotate-12 shadow-lg hidden md:block"
                />
              </div>
            </ScrollStaggerItem>
          </div>
        </div>
      </ScrollStagger>
    </section>
  );
}
