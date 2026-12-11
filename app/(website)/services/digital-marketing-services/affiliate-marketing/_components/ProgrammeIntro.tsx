"use client";

import {
  DoodleLayer,
  Halftone,
  PlusGrid,
  Sparkle,
  Squiggle,
} from "@/app/(website)/_components/Doodles";
import ParallaxImage from "@/components/ParallaxImage";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import ScrollShape from "@/components/ScrollShape";
import { CATEGORIES, PARTNER_IMAGE } from "@/lib/constant/affiliate-marketing";
import { cn } from "@/lib/utils";

/** Colorful sticker palette for the category chips. */
const CHIP_INKS = [
  "bg-[#FF8A5C] text-white",
  "bg-[#FFD84D] text-[#132B3F]",
  "bg-[#132B3F] text-[#FFF4DE]",
  "bg-[#FFF4DE] text-[#132B3F]",
  "bg-[#FF8A5C] text-white",
] as const;

export type ProgrammeIntroData = {
  heading: string;
  description: string;
  categories: typeof CATEGORIES;
  partnerImage: typeof PARTNER_IMAGE;
  imageBadge: string;
  leftCaption: string;
  rightCaption: string;
};

export const DEFAULT_DATA: ProgrammeIntroData = {
  heading: "A programme with range",
  description:
    "Whether you’re a seasoned marketer or just starting, we equip you with the tools and support to maximize your earning potential - with affiliate programs across industries. The best company in Ambernath for affiliate marketing.",
  categories: CATEGORIES,
  partnerImage: PARTNER_IMAGE,
  imageBadge: "Track every click and sale",
  leftCaption: "Partner dashboard",
  rightCaption: "Clicks, leads and commission",
};

export default function ProgrammeIntro({
  data = DEFAULT_DATA,
}: {
  data?: ProgrammeIntroData;
}) {
  const {
    heading,
    description,
    categories,
    partnerImage,
    imageBadge,
    leftCaption,
    rightCaption,
  } = data;
  return (
    <section
      className="relative overflow-hidden border-t py-16 md:px-10 md:py-20"
      aria-label="Affiliate programme range"
    >
      <DoodleLayer>
        <Halftone className="absolute top-10 right-[7%] hidden size-14 text-[#132B3F]/10 lg:block" />
        <PlusGrid className="absolute bottom-24 left-[3%] hidden size-12 text-[#FF8A5C]/15 xl:block" />
        <ScrollShape
          rotate={38}
          drift={0.06}
          className="absolute top-1/3 right-[16%] hidden size-4 text-[#FFD84D]/70 md:block"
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

        <ScrollStaggerItem y={26} className="mt-10">
          <ul className="flex flex-wrap items-center gap-3">
            {categories.map((category, index) => (
              <li
                key={category}
                className={cn(
                  "inline-flex -rotate-1 items-center rounded-full px-4 py-2 text-sm font-extrabold tracking-tight shadow-md transition-transform duration-300 hover:-translate-y-1 hover:rotate-0 motion-reduce:transition-none motion-reduce:hover:translate-y-0",
                  index % 2 === 0 ? "rotate-1" : "-rotate-2",
                  CHIP_INKS[index % CHIP_INKS.length],
                )}
              >
                {category}
              </li>
            ))}
          </ul>
        </ScrollStaggerItem>

        <ScrollStaggerItem y={36} className="mt-14">
          <div className="relative">
            <span
              aria-hidden="true"
              className="absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-3xl border-2 border-[#FF8A5C]"
            />

            <div className="relative overflow-hidden rounded-3xl border-2 border-[#132B3F] bg-[#132B3F]">
              <ParallaxImage
                src={partnerImage.src}
                alt={partnerImage.alt}
                className="aspect-4/3 sm:aspect-video"
                sizes="(max-width: 1024px) 92vw, 80vw"
                amount={8}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#132B3F]/35 to-transparent"
              />

              <div className="absolute bottom-4 left-4 inline-flex -rotate-2 items-center gap-2 rounded-full bg-[#FFF4DE] px-4 py-2 text-[0.65rem] font-extrabold tracking-[0.16em] text-[#132B3F] uppercase shadow-lg">
                <Sparkle className="size-3 text-[#FF8A5C]" />
                {imageBadge}
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t border-border pt-3">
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
