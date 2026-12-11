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
  Halftone,
  Sparkle,
  Squiggle,
} from "@/app/(website)/_components/Doodles";
import ParallaxImage from "@/components/ParallaxImage";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import ScrollShape from "@/components/ScrollShape";
import {
  DELIVERABLES,
  WORKSTATION_IMAGE,
} from "@/lib/constant/graphic-designing";

export type DeliverablesPosterData = {
  heading: string;
  description: string;
  chipLabel: string;
  deliverables: typeof DELIVERABLES;
  image: typeof WORKSTATION_IMAGE;
};

export const DEFAULT_DATA: DeliverablesPosterData = {
  heading: "What you get from us",
  description: "Design and video, plus the reach they earn.",
  chipLabel: "Design & video under one roof",
  deliverables: DELIVERABLES,
  image: WORKSTATION_IMAGE,
};

export default function DeliverablesPoster({
  data = DEFAULT_DATA,
}: {
  data?: DeliverablesPosterData;
}) {
  const { heading, description, chipLabel, deliverables, image } = data;
  const [design, video, awareness, connection] = deliverables;
  const ledger = [design, video, awareness, connection];
  const frameRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ["start end", "end start"],
  });

  // The poster rotates a hair as it arrives, like a print laid down by hand.
  const tilt = useTransform(
    scrollYProgress,
    [0, 0.5],
    reduced ? [0, 0] : [2.5, 0],
  );

  return (
    <section
      className="relative overflow-hidden border-t py-16 md:px-10 md:py-20"
      aria-label="What you get from us"
    >
      <DoodleLayer>
        <Halftone className="absolute top-8 left-[5%] hidden size-14 text-[#132B3F]/8 lg:block" />
        <ScrollShape
          rotate={28}
          drift={0.06}
          className="absolute top-1/4 right-[6%] hidden size-5 text-[#FF8A5C]/60 md:block"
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

        <div className="mt-14 grid items-start gap-10 lg:grid-cols-12 lg:gap-x-14">
          <div ref={frameRef} className="lg:col-span-7">
            <ScrollStaggerItem y={28}>
              <motion.div style={{ rotate: tilt }} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-3xl border-2 border-[#FF8A5C]"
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
                    className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#132B3F]/40 to-transparent"
                  />

                  <div className="absolute bottom-4 left-4 inline-flex -rotate-2 items-center gap-2 rounded-full bg-[#FFF4DE] px-4 py-2 text-[0.65rem] font-extrabold tracking-[0.16em] text-[#132B3F] uppercase shadow-lg">
                    <Sparkle className="size-3 text-[#FF8A5C]" />
                    {chipLabel}
                  </div>
                </div>
              </motion.div>
            </ScrollStaggerItem>
          </div>

          <ScrollStagger className="lg:col-span-5">
            {ledger.map(({ title, description }, index) => (
              <ScrollStaggerItem
                key={title}
                y={24}
                className="group border-t border-border py-7 first:border-t-0 first:pt-0 last:pb-0"
              >
                <article className="relative">
                  <div className="flex items-start gap-4">
                    <span
                      aria-hidden="true"
                      className="text-[0.68rem] font-bold tabular-nums tracking-[0.1em] text-muted-foreground/45"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-lg font-bold tracking-tight text-foreground transition-colors duration-300 group-hover:text-[#FF8A5C] md:text-xl motion-reduce:transition-none">
                        {title}
                      </h3>
                      <p className="mt-2 leading-relaxed text-muted-foreground">
                        {description}
                      </p>
                    </div>
                  </div>
                </article>
              </ScrollStaggerItem>
            ))}
          </ScrollStagger>
        </div>
      </ScrollStagger>
    </section>
  );
}
