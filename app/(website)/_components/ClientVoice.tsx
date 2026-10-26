"use client";

import { Star } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import Reveal from "@/components/Reveal";
import {
  ScrollStagger,
} from "@/components/ScrollReveal";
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
 * then sit still. No carousel - every quote is on the table.
 */

const CREAM = { band: "bg-[#FFF4DE]", ink: "text-[#132B3F]" };
const CARD_YELLOW = "bg-[#FFD84D] text-[#132B3F]";
const CARD_WHITE = "bg-white text-foreground";

/** Resting tilts per card position (md+ only, via CSS `rotate` so it
 * composes with framer-motion's animated transform without doubling). */
const RESTING_TILT = [
  "md:-rotate-8 md:z-0",
  "md:rotate-2 md:z-10 md:-mx-8 md:translate-y-3",
  "md:rotate-9 md:z-0",
];

/** Extra starting rotation while the card "deals in", per position. */
const ENTRY_TILT = [-18, 12, 20];

const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("");

export default function ClientVoice() {
  const reduced = useReducedMotion();
  const count = TESTIMONIALS.length;
  const projectStat =
    STORY_STATS.find((stat) => /project/i.test(stat.label))?.value ?? "120+";

  const cardVariants = (index: number): Variants => ({
    hidden: reduced
      ? { opacity: 0 }
      : { opacity: 0, y: 60, rotate: ENTRY_TILT[index % ENTRY_TILT.length] },
    show: reduced
      ? { opacity: 1, transition: { duration: 0 } }
      : {
          opacity: 1,
          y: 0,
          rotate: 0,
          transition: { type: "spring", stiffness: 120, damping: 14 },
        },
  });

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

        {/* Fanned hand of review cards - dealt in once, then sit still */}
        <ScrollStagger className="mt-10 md:mt-16">
          <ul className="flex flex-col items-stretch gap-5 md:flex-row md:items-center md:justify-center">
            {TESTIMONIALS.map((testimonial, index) => (
              <motion.li
                key={testimonial.name}
                variants={cardVariants(index)}
                className="mx-auto w-full max-w-md md:mx-0 md:w-[23rem]"
              >
                <figure
                  className={cn(
                    "group flex h-full flex-col rounded-3xl p-6 shadow-xl transition-transform duration-300 ease-out motion-safe:hover:shadow-2xl md:p-7",
                    index % 2 === 0 ? CARD_YELLOW : CARD_WHITE,
                    RESTING_TILT[index % RESTING_TILT.length],
                    "md:hover:rotate-0",
                  )}
                >
                  <div
                    aria-label="Rated 5 out of 5"
                    className={cn(
                      "flex gap-1",
                      index % 2 === 0
                        ? "text-[#132B3F]"
                        : "text-[#132B3F]",
                    )}
                  >
                    {Array.from({ length: 5 }).map((_, star) => (
                      <Star
                        key={star}
                        aria-hidden="true"
                        className="size-5 fill-current"
                      />
                    ))}
                  </div>

                  <blockquote className="mt-4 flex-1 text-[0.95rem] leading-relaxed font-medium md:text-base">
                    &ldquo;{testimonial.quote}&rdquo;
                  </blockquote>

                  <figcaption className="mt-6 flex items-center gap-3">
                    <span
                      className={cn(
                        "flex size-11 shrink-0 items-center justify-center rounded-full text-sm font-bold tracking-tight",
                        index % 2 === 0
                          ? "bg-white text-[#132B3F]"
                          : "bg-[#132B3F] text-white",
                      )}
                      aria-hidden="true"
                    >
                      {initials(testimonial.name)}
                    </span>
                    <span className="min-w-0">
                      <cite
                        className={cn(
                          "block text-base font-extrabold tracking-wide uppercase",
                          index % 2 === 0
                            ? "text-[#132B3F]"
                            : "text-foreground",
                        )}
                      >
                        {testimonial.name}
                      </cite>
                      <span className="mt-0.5 block text-sm opacity-75">
                        {testimonial.role}
                      </span>
                    </span>
                  </figcaption>
                </figure>
              </motion.li>
            ))}
          </ul>
        </ScrollStagger>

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
