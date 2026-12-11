"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useRef } from "react";
import {
  DoodleLayer,
  SketchArrow,
  Sparkle,
  Squiggle,
} from "@/app/(website)/_components/Doodles";
import ParallaxImage from "@/components/ParallaxImage";
import Reveal from "@/components/Reveal";
import ScrollShape from "@/components/ScrollShape";
import { IDENTITY_BAND, POSITIONING } from "@/lib/constant/brand-management";
import PositioningRings from "./PositioningRings";

export type PositioningStatementData = {
  statement: string;
  support: string;
  supportTail: string;
  identityBand: typeof IDENTITY_BAND;
};

export const DEFAULT_DATA: PositioningStatementData = {
  statement: POSITIONING.statement,
  support: POSITIONING.support,
  supportTail:
    "As the best company in Ambernath for brand work, we keep that support honest, weekly and accountable.",
  identityBand: IDENTITY_BAND,
};

export default function PositioningStatement({
  data = DEFAULT_DATA,
}: {
  data?: PositioningStatementData;
}) {
  const { statement, support, supportTail, identityBand } = data;
  const frameRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ["start end", "end start"],
  });

  // Scroll-driven zoom: the identity image eases bigger as it scrolls up
  // through the section (kept calm for reduced-motion users).
  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    reduced ? [1, 1] : [0.85, 1.22],
  );

  return (
    <section className="relative overflow-hidden border-t py-16 md:px-10 md:py-20">
      <DoodleLayer>
        <ScrollShape
          rotate={38}
          drift={0.06}
          className="absolute top-8 right-[12%] size-5 text-[#FF8A5C]/50"
        >
          <Sparkle className="doodle-drift size-full" />
        </ScrollShape>
        <Squiggle
          aria-hidden="true"
          className="absolute bottom-10 left-[6%] w-36 text-[#132B3F]/15"
        />
      </DoodleLayer>

      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <PositioningRings className="absolute right-0 top-0 size-40 text-primary/15 lg:size-64" />
      </div>

      <Reveal className="relative">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-x-14">
          <div className="lg:col-span-8">
            <h2 className="text-[clamp(2.25rem,5.5vw,3.75rem)] leading-[1.05] font-black tracking-tight text-balance text-[#132B3F]">
              {statement}
            </h2>
            <Squiggle aria-hidden="true" className="mt-6 w-44 text-[#FF8A5C]" />
          </div>
          <p className="leading-relaxed text-muted-foreground lg:col-span-4 lg:pt-2">
            {support} {supportTail}
          </p>
        </div>

        <motion.div
          ref={frameRef}
          style={{ scale }}
          className="relative mt-12  aspect-4/3 overflow-hidden rounded-4xl border-8 border-dashed bg-muted sm:aspect-video lg:aspect-21/9 border-primary"
        >
          <ParallaxImage
            src={identityBand.src}
            alt={identityBand.alt}
            className="absolute inset-0"
            sizes="(max-width: 768px) 100vw, 90vw"
            amount={8}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-linear-to-t from-foreground/10 to-transparent"
          />
        </motion.div>

        <SketchArrow
          aria-hidden="true"
          className="absolute bottom-8 right-10 hidden size-8 text-[#FF8A5C]/60 lg:block"
        />
      </Reveal>
    </section>
  );
}
