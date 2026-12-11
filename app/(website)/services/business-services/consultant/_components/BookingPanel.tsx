"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import CircleTextBadge from "@/app/(website)/_components/CircleTextBadge";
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
import {
  BOOKING_IMAGE,
  CONSULTATION_CALENDLY_URL,
  CONSULTATION_NOTE,
} from "@/lib/constant/consultant";

export type BookingPanelData = {
  eyebrow: string;
  heading: string;
  note: typeof CONSULTATION_NOTE;
  calendlyUrl: typeof CONSULTATION_CALENDLY_URL;
  ctaLabel: string;
  ctaHint: string;
  badgeWords: string;
  image: typeof BOOKING_IMAGE;
  imageLabel: string;
  imageMeta: string;
};

export const DEFAULT_DATA: BookingPanelData = {
  eyebrow: "Free first call",
  heading: "Start with a 30-minute conversation.",
  note: CONSULTATION_NOTE,
  calendlyUrl: CONSULTATION_CALENDLY_URL,
  ctaLabel: "Book a 30-minute call",
  ctaHint: "Opens Calendly — no card needed",
  badgeWords: "Thirty minutes · Free first call · ",
  image: BOOKING_IMAGE,
  imageLabel: "The first conversation",
  imageMeta: "No deck · Just your business",
};

export default function BookingPanel({
  data = DEFAULT_DATA,
}: {
  data?: BookingPanelData;
}) {
  const {
    eyebrow,
    heading,
    note,
    calendlyUrl,
    ctaLabel,
    ctaHint,
    badgeWords,
    image,
    imageLabel,
    imageMeta,
  } = data;
  const frameRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ["start end", "end start"],
  });

  const slip = useTransform(
    scrollYProgress,
    [0, 1],
    reduced ? [0, 0] : [-18, 18],
  );

  return (
    <section className="relative overflow-hidden md:bg-[#FFF4DE] py-16 md:px-10 md:py-24">
      <DoodleLayer>
        <Halftone className="absolute top-8 right-[6%] hidden size-16 text-[#132B3F]/10 lg:block" />
        <PlusGrid className="absolute bottom-10 left-[5%] hidden size-12 text-[#FF8A5C]/20 xl:block" />
        <ScrollShape
          rotate={50}
          drift={0.07}
          className="absolute top-1/3 left-[3%] hidden size-5 text-[#FF8A5C]/70 md:block"
        >
          <Sparkle className="size-full" />
        </ScrollShape>
      </DoodleLayer>

      <ScrollStagger className="relative mx-auto max-w-7xl">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-x-14">
          <div className="lg:col-span-5">
            <ScrollStaggerItem y={20}>
              <span className="inline-flex -rotate-1 items-center gap-2 rounded-full border-2 border-dashed border-[#132B3F] bg-[#FFF4DE] px-4 py-2 text-[0.65rem] font-extrabold tracking-[0.18em] text-[#132B3F] uppercase">
                <Sparkle aria-hidden="true" className="size-3 text-[#FF8A5C]" />
                {eyebrow}
              </span>
            </ScrollStaggerItem>

            <ScrollStaggerItem y={24}>
              <h2 className="mt-7 text-[clamp(2rem,5vw,3.5rem)] leading-[1.02] font-black tracking-tight text-[#132B3F] text-balance">
                {heading}
              </h2>
              <Squiggle
                aria-hidden="true"
                className="mt-4 w-36 text-[#FF8A5C]"
              />
            </ScrollStaggerItem>

            <ScrollStaggerItem y={24}>
              <p className="mt-7 max-w-[46ch] border-l-2 border-[#132B3F]/25 pl-5 leading-relaxed text-[#132B3F]/75">
                {note}
              </p>
            </ScrollStaggerItem>

            <ScrollStaggerItem y={24}>
              <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3">
                <a
                  href={calendlyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#132B3F] px-6 py-3 text-xs font-extrabold tracking-[0.16em] text-[#FFF4DE] uppercase transition-colors duration-300 hover:bg-[#FF8A5C] focus-visible:ring-[3px] focus-visible:ring-[#132B3F]/50 outline-none active:scale-[0.98]"
                >
                  {ctaLabel}
                  <ArrowUpRight className="size-3.5" />
                </a>
                <span className="text-[0.7rem] font-semibold tracking-[0.12em] text-[#132B3F]/50 uppercase">
                  {ctaHint}
                </span>
              </div>
            </ScrollStaggerItem>
          </div>

          <div ref={frameRef} className="relative lg:col-span-7">
            <ScrollStaggerItem y={28}>
              <div className="relative">
                <motion.div
                  aria-hidden="true"
                  style={{ x: slip }}
                  className="absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-3xl border-2 border-[#FF8A5C] motion-reduce:translate-x-0 motion-reduce:translate-y-0"
                />

                <div className="relative overflow-hidden rounded-3xl border-2 border-[#132B3F] bg-[#132B3F]">
                  <ParallaxImage
                    src={image.src}
                    alt={image.alt}
                    className="aspect-4/3 sm:aspect-16/10"
                    sizes="(max-width: 1024px) 92vw, 56vw"
                    amount={8}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#132B3F]/35 to-transparent"
                  />
                </div>

                <CircleTextBadge
                  id="consultation-seal"
                  words={badgeWords}
                  textClass="fill-[#132B3F]"
                  size="size-24 md:size-28"
                  className="absolute bottom-13 left-4 rounded-full border-2 border-[#132B3F] bg-[#FFF4DE] drop-shadow-lg"
                  duration={22}
                  reverse
                />

                <div className="mt-5 ml-10 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t border-[#132B3F]/20 pt-4">
                  <span className="text-xs font-extrabold tracking-[0.18em] text-[#132B3F] uppercase">
                    {imageLabel}
                  </span>
                  <span className="text-xs tracking-[0.1em] text-[#132B3F]/55 uppercase">
                    {imageMeta}
                  </span>
                </div>
              </div>
            </ScrollStaggerItem>
          </div>
        </div>
      </ScrollStagger>
    </section>
  );
}
