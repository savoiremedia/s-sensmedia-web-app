"use client";

import {
  Cart,
  DoodleLayer,
  PriceTag,
  Squiggle,
} from "@/app/(website)/_components/Doodles";
import ParallaxImage from "@/components/ParallaxImage";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import { REVEAL_IMAGE } from "@/lib/constant/ecommerce-marketing";

export type IntroStatementData = {
  heading: string;
  description: string;
  chips: {
    quote: string;
    dataFirst: string;
  };
  revealImage: typeof REVEAL_IMAGE;
  imageBadge: string;
  leftCaption: string;
  rightCaption: string;
};

export const DEFAULT_DATA: IntroStatementData = {
  heading: "Your one-stop shop for e-commerce marketing.",
  description:
    "Campaigns, storytelling and conversion optimization — everything that moves product, under one roof. For e-commerce brands, we are the best company in Ambernath.",
  chips: {
    quote: "Free quote",
    dataFirst: "Data-first",
  },
  revealImage: REVEAL_IMAGE,
  imageBadge: "Everything under one roof",
  leftCaption: "Full funnel, one team",
  rightCaption: "Reach through to loyalty",
};

export default function IntroStatement({
  data = DEFAULT_DATA,
}: {
  data?: IntroStatementData;
}) {
  const {
    heading,
    description,
    chips,
    revealImage,
    imageBadge,
    leftCaption,
    rightCaption,
  } = data;
  return (
    <section className="relative overflow-hidden border-t py-16 md:px-10 md:py-20 bg-white">
      <DoodleLayer>
        <Cart className="absolute top-10 right-[10%] hidden size-14 text-[#132B3F]/10 lg:block" />
        <PriceTag className="absolute bottom-10 left-[8%] hidden size-12 rotate-12 text-[#FF8A5C]/15 lg:block" />
        <Dash className="absolute top-[40%] left-[3%] hidden size-10 text-[#FFD84D]/20 lg:block" />
        <Squiggle
          aria-hidden="true"
          className="absolute bottom-8 right-[6%] w-32 text-[#FF8A5C]/30 hidden md:block"
        />
      </DoodleLayer>

      <ScrollStagger className="relative">
        <ScrollStaggerItem y={20}>
          <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-x-14">
            <div className="lg:col-span-8">
              <h2 className="mt-6 text-[clamp(1.75rem,3.5vw,2.75rem)] leading-[1.15] font-medium tracking-tight text-balance">
                {heading}
              </h2>
              <Squiggle
                aria-hidden="true"
                className="mt-6 w-44 text-[#FF8A5C]"
              />
            </div>
            <div className="lg:col-span-4 lg:pt-2">
              <p className="leading-relaxed text-muted-foreground">
                {description}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#132B3F] px-3 py-1.5 text-[0.65rem] font-extrabold tracking-[0.12em] text-[#FFF4DE] uppercase shadow-md rotate-[0.5deg]">
                  <PriceTag
                    aria-hidden="true"
                    className="size-3 text-[#FFD84D]"
                  />
                  {chips.quote}
                </span>
                <span className="inline-flex items-center rounded-full border-2 border-dashed border-[#132B3F]/15 px-3 py-1.5 text-[0.65rem] font-extrabold tracking-[0.12em] text-[#132B3F] uppercase rotate-[-0.5deg]">
                  {chips.dataFirst}
                </span>
              </div>
            </div>
          </div>
        </ScrollStaggerItem>

        <ScrollStaggerItem y={36} className="mt-14">
          <div className="relative">
            <span
              aria-hidden="true"
              className="absolute inset-0 translate-x-3 translate-y-3 rounded-3xl border-2 border-[#FF8A5C]"
            />
            <div className="relative overflow-hidden rounded-3xl border-2 border-[#132B3F] bg-[#132B3F] shadow-2xl">
              <ParallaxImage
                src={revealImage.src}
                alt={revealImage.alt}
                className="aspect-[4/3] lg:aspect-[21/9]"
                sizes="(max-width: 1024px) 92vw, 80vw"
                amount={10}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#132B3F]/40 to-transparent"
              />
              <div className="absolute bottom-5 left-5 inline-flex -rotate-2 items-center gap-2.5 rounded-full bg-[#FF8A5C] px-4 py-2.5 text-[0.65rem] font-extrabold tracking-[0.16em] text-white uppercase shadow-xl">
                <Cart aria-hidden="true" className="size-4" />
                {imageBadge}
              </div>
              <PriceTag
                aria-hidden="true"
                className="absolute -top-3 -right-2 size-14 text-[#FFD84D] rotate-12 shadow-lg hidden md:block"
              />
            </div>
            <div className="mt-4  flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t border-border pt-3">
              <span className="text-[0.68rem] font-extrabold tracking-[0.18em] text-foreground uppercase">
                {leftCaption}
              </span>
              <span className="text-[0.68rem] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
                {rightCaption}
              </span>
            </div>
          </div>
        </ScrollStaggerItem>
      </ScrollStagger>
    </section>
  );
}

function Dash({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="4"
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M4 20h32M4 12h32" />
    </svg>
  );
}
