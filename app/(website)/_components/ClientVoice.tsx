"use client";

import Reveal from "@/components/Reveal";
import FanTestimonials from "@/components/FanTestimonials";
import ScrollShape from "@/components/ScrollShape";
import {
  BRAND_NAMES,
  STORY_STATS,
  TESTIMONIALS,
} from "@/lib/constant/story";
import { cn } from "@/lib/utils";
import { DoodleLayer, PlusGrid, Sparkle } from "./Doodles";

/**
 * Review section restyled after the visonaria /about treatment measured
 * on the reference site: a cream band, a giant uppercase "trusted by"
 * headline, and a fanned hand of yellow/white review cards that "deal"
 * into place once (staggered spring from an over-rotated position) and
 * then sit still. No carousel - every quote is on the table. The fan
 * itself lives in the shared `components/FanTestimonials.tsx`.
 */

const CREAM = { band: "bg-[#FFF4DE]", ink: "text-[#132B3F]" };

export default function ClientVoice() {
  const projectStat =
    STORY_STATS.find((stat) => /project/i.test(stat.label))?.value ?? "120+";

  const names = BRAND_NAMES.map((name) => (
    <li
      key={name}
      className="font-medium tracking-tight text-[#132B3F]/50"
    >
      {name}
    </li>
  ));

  return (
    <section
      className="relative border-t py-16 md:px-4 md:py-20"
      aria-label="Client testimonials"
    >
      <div
        className={cn(
          "relative overflow-hidden rounded-4xl px-6 py-14 md:px-10 md:py-20",
          CREAM.band,
        )}
      >
        <DoodleLayer>
          <PlusGrid className="absolute bottom-8 right-4 hidden size-14 text-[#132B3F]/10 lg:block" />
          <ScrollShape
            rotate={40}
            drift={0.05}
            className="absolute top-8 right-[12%] hidden size-5 text-[#132B3F]/25 md:block"
          >
            <Sparkle className="doodle-drift size-full" />
          </ScrollShape>
          <ScrollShape
            rotate={-34}
            drift={-0.07}
            className="absolute bottom-24 left-6 hidden size-4 text-[#132B3F]/20 lg:block"
          >
            <Sparkle className="doodle-drift size-full" />
          </ScrollShape>
        </DoodleLayer>

        {/* Giant "trusted by" headline, visonaria-style */}
        <Reveal y={20}>
          <div className="relative max-w-3xl">
            <p
              className={cn(
                "text-xs font-semibold tracking-[0.22em] uppercase opacity-70",
                CREAM.ink,
              )}
            >
              Testimonials
            </p>
            <h2
              className={cn(
                "mt-2 text-[clamp(2.5rem,7vw,5.25rem)] leading-[0.95] font-black tracking-tight uppercase",
                CREAM.ink,
              )}
            >
              <span className="block">Trusted by</span>
              <span className="block">
                {projectStat} brands
              </span>
            </h2>
          </div>
        </Reveal>

        {/* Fanned hand of review cards - shared component, dealt in once */}
        <FanTestimonials items={TESTIMONIALS} className="mt-10 md:mt-16" />

        {/* Brand marquee, kept inside the cream band */}
        <Reveal>
          <div className="group mt-12 overflow-hidden text-base mask-[linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] md:text-lg">
            <div className="flex w-max animate-[brand-marquee_40s_linear_infinite] group-hover:[animation-play-state:paused] motion-reduce:animate-none">
              <ul className="flex shrink-0 items-center gap-10 pr-10 md:gap-14 md:pr-14">
                {names}
              </ul>
              <ul
                aria-hidden="true"
                className="flex shrink-0 items-center gap-10 pr-10 md:gap-14 md:pr-14"
              >
                {names}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
