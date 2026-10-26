"use client";

import { Star } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ScrollStagger } from "@/components/ScrollReveal";
import { cn } from "@/lib/utils";

/**
 * Fanned hand of review cards, shared by the home page (ClientVoice) and
 * the our-story page. Borrowed from the visonaria /about treatment
 * measured on the reference site: alternating yellow/white cards resting
 * at fixed tilts that "deal" into place once (staggered spring from an
 * over-rotated position) and then sit still.
 */

export type FanTestimonial = {
  quote: string;
  name: string;
  role: string;
};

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

export default function FanTestimonials({
  items,
  className,
}: {
  items: FanTestimonial[];
  className?: string;
}) {
  const reduced = useReducedMotion();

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

  return (
    <ScrollStagger className={className}>
      <ul className="flex flex-col items-stretch gap-5 md:flex-row md:items-center md:justify-center">
        {items.map((item, index) => (
          <motion.li
            key={item.name}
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
                className="flex gap-1 text-[#132B3F]"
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
                &ldquo;{item.quote}&rdquo;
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
                  {initials(item.name)}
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
                    {item.name}
                  </cite>
                  <span className="mt-0.5 block text-sm opacity-75">
                    {item.role}
                  </span>
                </span>
              </figcaption>
            </figure>
          </motion.li>
        ))}
      </ul>
    </ScrollStagger>
  );
}
