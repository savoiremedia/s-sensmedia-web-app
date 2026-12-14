"use client";

import {
  DoodleLayer,
  Megaphone,
  Squiggle,
  Target,
} from "@/app/(website)/_components/Doodles";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import { AD_PREVIEW, POSITIONING } from "@/lib/constant/paid-advertising";

export default function AdAnatomy() {
  return (
    <section className="relative overflow-hidden border-t py-16 md:px-10 md:py-20 bg-[#FFFDF8]">
      <DoodleLayer>
        <Target
          aria-hidden="true"
          className="absolute top-10 right-[8%] hidden size-16 text-[#FF8A5C]/15 lg:block"
        />
        <Megaphone
          aria-hidden="true"
          className="absolute bottom-10 left-[5%] hidden size-14 text-[#132B3F]/10 lg:block rotate-[-15deg]"
        />
        <Squiggle
          aria-hidden="true"
          className="absolute top-1/3 left-[2%] w-32 text-[#FFD84D]/20 hidden md:block"
        />
      </DoodleLayer>

      <ScrollStagger className="relative">
        <ScrollStaggerItem y={20}>
          <div className="grid gap-6 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <span className="inline-flex -rotate-1 items-center gap-2 rounded-full bg-[#FF8A5C] px-3 py-1.5 text-[0.65rem] font-extrabold tracking-[0.18em] text-white uppercase shadow-md">
                <Target aria-hidden="true" className="size-3" /> Ad anatomy
              </span>
              <h2 className="mt-5 text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight text-balance">
                {POSITIONING.statement}
              </h2>
              <Squiggle
                aria-hidden="true"
                className="mt-4 w-44 text-[#FF8A5C]"
              />
            </div>
            <p className="max-w-[42ch] leading-relaxed text-muted-foreground md:col-span-5">
              {POSITIONING.support}
            </p>
          </div>
        </ScrollStaggerItem>

        <ScrollStaggerItem y={28} className="mt-14">
          <div className="relative">
            <span
              aria-hidden="true"
              className="absolute inset-0 translate-x-3 translate-y-3 rounded-3xl border-2 border-[#FF8A5C]"
            />
            <div className="relative overflow-hidden rounded-3xl border-2 border-[#132B3F] bg-[#132B3F] shadow-2xl">
              <img
                src={AD_PREVIEW.image.src}
                alt={AD_PREVIEW.image.alt}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#132B3F]/40 to-transparent"
              />
              <div className="absolute bottom-5 left-5 right-5 rounded-2xl bg-[#FFF4DE]/95 p-5 shadow-xl backdrop-blur-sm">
                <span className="text-[0.65rem] font-extrabold tracking-[0.16em] text-[#FF8A5C] uppercase">
                  {AD_PREVIEW.brand}
                </span>
                <h3 className="mt-1 text-xl font-black tracking-tight text-[#132B3F]">
                  {AD_PREVIEW.headline}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#132B3F]/70">
                  {AD_PREVIEW.body}
                </p>
                <span className="mt-3 inline-flex rotate-[-1deg] items-center gap-1.5 rounded-full bg-[#FF8A5C] px-3 py-1 text-[0.65rem] font-extrabold text-white uppercase shadow-md">
                  {AD_PREVIEW.cta}
                </span>
              </div>
              <Target
                aria-hidden="true"
                className="absolute -top-3 -right-3 size-14 text-[#FFD84D]/20 rotate-12 hidden md:block"
              />
            </div>
            <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t border-border pt-3">
              <span className="text-[0.68rem] font-extrabold tracking-[0.18em] text-foreground uppercase">
                Targeted placement
              </span>
              <span className="text-[0.68rem] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
                Data-led, not guesswork
              </span>
            </div>
          </div>
        </ScrollStaggerItem>
      </ScrollStagger>
    </section>
  );
}
