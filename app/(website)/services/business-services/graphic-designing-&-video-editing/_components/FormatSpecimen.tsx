"use client";

import { motion, useReducedMotion } from "framer-motion";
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
import { FORMATS, TIMELINE_IMAGE } from "@/lib/constant/graphic-designing";

const DESIGN_COUNT = 5;

function CropMarks({
  className,
  draw = true,
}: {
  className?: string;
  draw?: boolean;
}) {
  const reduced = useReducedMotion();
  const path = <path d="M0 12V0h12M28 0h12v12M40 28v12H28M12 40H0V28" />;

  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
      className={className}
    >
      {draw && !reduced ? (
        <motion.path
          d="M0 12V0h12M28 0h12v12M40 28v12H28M12 40H0V28"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, margin: "0px 0px -15% 0px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        />
      ) : (
        path
      )}
    </svg>
  );
}

export type FormatSpecimenData = {
  heading: string;
  description: string;
  formats: typeof FORMATS;
  designLabel: string;
  motionLabel: string;
  formatsLabel: string;
  image: typeof TIMELINE_IMAGE;
  imageLabel: string;
  imageMeta: string;
};

export const DEFAULT_DATA: FormatSpecimenData = {
  heading: "Everything we design and edit",
  description:
    "From the first logo to the final cut — it all ships from one team, the best company in Ambernath for design and video.",
  formats: FORMATS,
  designLabel: "Graphic design",
  motionLabel: "Video & motion",
  formatsLabel: "formats",
  image: TIMELINE_IMAGE,
  imageLabel: "Edit suite",
  imageMeta: "Timeline to final cut",
};

export default function FormatSpecimen({
  data = DEFAULT_DATA,
}: {
  data?: FormatSpecimenData;
}) {
  const {
    heading,
    description,
    formats,
    designLabel,
    motionLabel,
    formatsLabel,
    image,
    imageLabel,
    imageMeta,
  } = data;
  const groups = [
    {
      label: designLabel,
      formats: formats.slice(0, DESIGN_COUNT).map((format, i) => ({
        format,
        index: i + 1,
      })),
      accent: false,
    },
    {
      label: motionLabel,
      formats: formats.slice(DESIGN_COUNT).map((format, i) => ({
        format,
        index: DESIGN_COUNT + i + 1,
      })),
      accent: true,
    },
  ] as const;

  return (
    <section
      className="relative overflow-hidden border-t py-16 md:px-10 md:py-20"
      aria-label="Everything we design and edit"
    >
      <DoodleLayer>
        <Halftone className="absolute top-10 right-[7%] hidden size-16 text-[#132B3F]/10 lg:block" />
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

        <div className="mt-14 grid gap-x-14 gap-y-12 md:grid-cols-2">
          {groups.map((group) => (
            <ScrollStagger key={group.label} gap={0.06}>
              <ScrollStaggerItem y={16}>
                <div className="flex items-center gap-3 border-b border-border pb-3">
                  <span
                    className={`text-[0.68rem] font-extrabold tracking-[0.18em] uppercase ${
                      group.accent ? "text-[#FF8A5C]" : "text-foreground"
                    }`}
                  >
                    {group.label}
                  </span>
                  <span className="text-[0.68rem] font-semibold tracking-[0.14em] text-muted-foreground/60 uppercase">
                    {group.formats.length} {formatsLabel}
                  </span>
                </div>
              </ScrollStaggerItem>

              <ul>
                {group.formats.map(({ format, index }) => (
                  <ScrollStaggerItem key={format} y={20}>
                    <li className="group flex items-baseline gap-4 border-b border-border/60 py-4">
                      <span className="w-7 shrink-0 text-[0.68rem] font-bold tabular-nums tracking-[0.1em] text-muted-foreground/50">
                        {String(index).padStart(2, "0")}
                      </span>
                      <span className="text-[clamp(1.5rem,3.4vw,2.25rem)] leading-tight font-black tracking-tight text-foreground transition-colors duration-300 group-hover:text-[#FF8A5C] motion-reduce:transition-none">
                        {format}
                      </span>
                      <span
                        aria-hidden="true"
                        className="ml-auto h-px w-0 shrink-0 bg-[#FF8A5C] transition-all duration-500 group-hover:w-12 motion-reduce:transition-none"
                      />
                    </li>
                  </ScrollStaggerItem>
                ))}
              </ul>
            </ScrollStagger>
          ))}
        </div>

        <ScrollStaggerItem y={36} className="mt-16">
          <div className="relative">
            <div className="relative aspect-[12/6] overflow-hidden rounded-3xl border border-border bg-muted">
              <ParallaxImage
                src={image.src}
                alt={image.alt}
                className="size-full"
                sizes="(max-width: 768px) 100vw, 80vw"
                amount={8}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#132B3F]/25 to-transparent"
              />
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-3 -left-3 hidden size-8 text-[#FF8A5C] sm:block"
            >
              <CropMarks className="size-full" />
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-3 -bottom-3 hidden size-8 rotate-180 text-[#FF8A5C] sm:block"
            >
              <CropMarks className="size-full" />
            </div>

            <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t border-border pt-3">
              <span className="text-[0.68rem] font-extrabold tracking-[0.18em] text-foreground uppercase">
                {imageLabel}
              </span>
              <span className="text-[0.68rem] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
                {imageMeta}
              </span>
            </div>
          </div>
        </ScrollStaggerItem>
      </ScrollStagger>
    </section>
  );
}
