"use client";

import {
  BarChart3,
  Camera as CameraIcon,
  Check,
  Megaphone,
  TrendingUp,
} from "lucide-react";
import Link from "next/link";
import {
  Camera,
  DoodleLayer,
  Heart,
  Star,
  SwooshArrow,
} from "@/app/(website)/_components/Doodles";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import { buttonVariants } from "@/components/ui/button";
import { DELIVERABLES } from "@/lib/constant/influencer-marketing";
import { cn } from "@/lib/utils";

const ICONS = {
  megaphone: Megaphone,
  camera: CameraIcon,
  trending: TrendingUp,
  chart: BarChart3,
} as const;

const ROW_ACCENTS = [
  "bg-[#FF8A5C] text-white",
  "bg-[#FFD84D] text-[#132B3F]",
  "bg-[#FFF4DE] text-[#132B3F]",
  "bg-white text-[#132B3F]",
];

export type WhatYouGetData = {
  eyebrow: string;
  heading: string;
  description: string;
  windowTitle: string;
  liveBadge: string;
  includedLabel: string;
  items: typeof DELIVERABLES;
  footnote: string;
  ctaLabel: string;
  sticker: string;
};

export const DEFAULT_DATA: WhatYouGetData = {
  eyebrow: "campaign-report · v4",
  heading: "What you get from S-Sense Media",
  description:
    "Strategy through analysis — handled end to end, so you can focus on your business.",
  windowTitle: "S-Sense · deliverables.txt",
  liveBadge: "Live",
  includedLabel: "Included",
  items: DELIVERABLES,
  footnote: "4 deliverables · 1 team · zero handoffs",
  ctaLabel: "Get your report",
  sticker: "Turned around",
};

export default function WhatYouGet({
  data = DEFAULT_DATA,
}: {
  data?: WhatYouGetData;
}) {
  const {
    eyebrow,
    heading,
    description,
    windowTitle,
    liveBadge,
    includedLabel,
    items,
    footnote,
    ctaLabel,
    sticker,
  } = data;
  return (
    <section className="relative overflow-hidden border-t py-16 md:px-10 md:py-20 md:bg-[#132B3F]">
      <DoodleLayer>
        <Star
          aria-hidden="true"
          className="absolute top-10 right-[7%] hidden size-14 text-[#FFD84D]/15 lg:block"
        />
        <Heart
          aria-hidden="true"
          className="absolute bottom-8 left-[10%] hidden size-10 text-[#FF8A5C]/15 lg:block"
        />
        <Camera
          aria-hidden="true"
          className="absolute top-1/2 right-[4%] hidden size-8 text-[#FFF4DE]/10 lg:block rotate-90"
        />
      </DoodleLayer>

      <ScrollStagger className="relative">
        <ScrollStaggerItem y={20}>
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-sm font-semibold text-muted-foreground md:text-[#FFF4DE]/60">
              {eyebrow}
            </span>
          </div>
          <h2 className="mt-5 text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight md:text-[#FFF4DE]">
            {heading}
          </h2>
          <p className="max-w-[40ch] mt-4 leading-relaxed  text-muted-foreground md:text-[#FFF4DE]/70">
            {description}
          </p>
        </ScrollStaggerItem>

        <ScrollStaggerItem y={26}>
          <div className="relative mt-10 max-w-5xl mx-auto">
            <div className="overflow-hidden rounded-3xl border-2 border-[#FFF4DE]/15 bg-[#FFF4DE] shadow-md md:shadow-2xl">
              <div className="flex items-center gap-3 border-b-2 border-[#132B3F]/10 bg-[#132B3F] px-5 py-3">
                <span aria-hidden="true" className="flex gap-1.5">
                  <span className="size-2.5 rounded-full bg-[#FF8A5C]" />
                  <span className="size-2.5 rounded-full bg-[#FFD84D]" />
                  <span className="size-2.5 rounded-full bg-[#FFF4DE]/40" />
                </span>
                <span className="truncate text-[0.65rem] font-extrabold uppercase tracking-[0.16em] text-[#FFF4DE]/70">
                  {windowTitle}
                </span>
                <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-[#FF8A5C] px-2.5 py-1 text-[0.6rem] font-extrabold uppercase tracking-wider text-white shadow-sm">
                  <span
                    aria-hidden="true"
                    className="size-1.5 animate-pulse rounded-full bg-white motion-reduce:animate-none"
                  />
                  {liveBadge}
                </span>
              </div>

              <ul className="divide-y-2 divide-[#132B3F]/10">
                {items.map(({ title, description, icon }, index) => {
                  const Icon = ICONS[icon];
                  return (
                    <li
                      key={title}
                      className="group flex items-start gap-4 px-5 py-5 transition-all duration-300 hover:bg-white/70 hover:pl-7 motion-reduce:transition-none sm:px-6"
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          "flex size-10 shrink-0 items-center justify-center rounded-xl shadow-sm transition-transform duration-300 group-hover:-rotate-6 motion-reduce:transition-none",
                          ROW_ACCENTS[index % ROW_ACCENTS.length],
                        )}
                      >
                        <Icon className="size-5" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                          <h3 className="text-base font-bold tracking-tight text-[#132B3F] sm:text-lg">
                            {title}
                          </h3>
                          <span className="inline-flex items-center gap-1 rounded-full bg-green-500/6 px-2 py-0.5 text-[0.6rem] font-extrabold uppercase tracking-wider text-[#132B3F]/60">
                            <Check
                              aria-hidden="true"
                              className="size-3 text-green-500"
                            />
                            {includedLabel}
                          </span>
                        </div>
                        <p className="mt-1 text-sm leading-relaxed text-[#132B3F]/65">
                          {description}
                        </p>
                      </div>
                      <span
                        aria-hidden="true"
                        className="hidden text-[0.65rem] font-extrabold tabular-nums text-[#132B3F]/35 sm:block"
                      >
                        {String(index + 1).padStart(2, "0")}/04
                      </span>
                    </li>
                  );
                })}
              </ul>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-[#132B3F]/10 bg-white/60 px-5 py-4 sm:px-6">
                <p className="text-[0.7rem] font-extrabold uppercase tracking-[0.16em] text-[#132B3F]/50">
                  {footnote}
                </p>
                <Link
                  href="/contact-us"
                  className={cn(
                    buttonVariants({ variant: "default" }),
                    "rounded-full bg-[#132B3F] text-[#FFF4DE] hover:bg-[#FF8A5C] hover:text-white",
                  )}
                >
                  {ctaLabel}{" "}
                  <SwooshArrow className="size-4 -rotate-45 text-[#FFF4DE] transition-colors group-hover:text-white" />
                </Link>
              </div>
            </div>

            <span
              aria-hidden="true"
              className="absolute -top-4 right-0 md:-right-3 inline-flex rotate-6 items-center gap-1.5 rounded-full bg-[#FFD84D] px-3.5 py-1.5 text-[0.6rem] font-extrabold uppercase tracking-[0.12em] text-[#132B3F] shadow-md"
            >
              <Heart className="size-3 text-[#FF8A5C]" /> {sticker}
            </span>
          </div>
        </ScrollStaggerItem>
      </ScrollStagger>
    </section>
  );
}
