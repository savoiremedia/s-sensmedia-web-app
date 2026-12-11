"use client";

import { DoodleLayer, Heart, Star } from "@/app/(website)/_components/Doodles";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import { STEPS } from "@/lib/constant/influencer-marketing";

export type CollaborationStepsData = {
  eyebrow: string;
  heading: string;
  description: string;
  steps: typeof STEPS;
  agencyLabel: string;
  brandLabel: string;
  deliveredLabel: string;
  readLabel: string;
  footnote: string;
};

export const DEFAULT_DATA: CollaborationStepsData = {
  eyebrow: "4 messages, start to finish",
  heading: "How a collaboration runs",
  description:
    "Four steps from first shortlist to final report — no guesswork in between.",
  steps: STEPS,
  agencyLabel: "S-Sense",
  brandLabel: "Your brand",
  deliveredLabel: "Delivered",
  readLabel: "Sent · read ✓",
  footnote: "Finally report delivered",
};

export default function CollaborationSteps({
  data = DEFAULT_DATA,
}: {
  data?: CollaborationStepsData;
}) {
  const {
    eyebrow,
    heading,
    description,
    steps,
    agencyLabel,
    brandLabel,
    deliveredLabel,
    readLabel,
    footnote,
  } = data;
  return (
    <section className="relative overflow-hidden border-t py-16 md:px-10 md:py-20 bg-[#FFFDF8]">
      <DoodleLayer>
        <Star
          aria-hidden="true"
          className="absolute top-10 right-[8%] hidden size-14 text-[#FFD84D]/15 lg:block"
        />
        <Heart
          aria-hidden="true"
          className="absolute bottom-10 left-[6%] hidden size-12 text-[#FF8A5C]/15 lg:block"
        />
      </DoodleLayer>
      <ScrollStagger className="relative">
        <ScrollStaggerItem y={20}>
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-sm font-semibold text-muted-foreground">
              {eyebrow}
            </span>
          </div>
          <h2 className="mt-5 text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight text-balance">
            {heading}
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground max-w-[40ch]">
            {description}
          </p>
        </ScrollStaggerItem>

        <div className="relative mt-12 max-w-5xl mx-auto">
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-6 border-l-2 border-dashed border-[#132B3F]/20 md:left-1/2 md:-translate-x-1/2"
          />

          <div className="relative flex flex-col gap-8">
            {steps.map(
              ({ number, title, description, from, avatar }, index) => {
                const isAgency = from === "agency";
                return (
                  <ScrollStaggerItem key={number} y={22}>
                    <div
                      className={`relative flex items-start gap-4 pl-0 md:gap-0 ${isAgency ? "md:flex-row" : "md:flex-row-reverse"}`}
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute left-6 z-10 flex size-9 -translate-x-1/2 items-center justify-center rounded-full border-2 border-[#FFFDF8] text-[0.6rem] font-extrabold shadow-md md:left-1/2 ${
                          isAgency
                            ? "bg-[#FF8A5C] text-white"
                            : "bg-[#132B3F] text-[#FFF4DE]"
                        }`}
                      >
                        {avatar}
                      </span>

                      <div className="w-full pl-10 md:w-1/2 md:pl-0">
                        <div
                          className={`relative max-w-[34ch] rounded-3xl border-2 px-5 py-4 shadow-sm md:max-w-none ${
                            isAgency
                              ? "md:mr-10 rounded-tl-md border-[#FF8A5C]/30 bg-[#FF8A5C] text-white"
                              : "md:ml-10 rounded-tr-md border-[#132B3F]/15 bg-white text-[#132B3F]"
                          }`}
                        >
                          <p
                            className={`text-[0.6rem] font-extrabold uppercase tracking-[0.16em] ${isAgency ? "text-white/70" : "text-[#132B3F]/50"}`}
                          >
                            {number} · {isAgency ? agencyLabel : brandLabel}
                          </p>
                          <h3 className="mt-1.5 text-lg font-bold tracking-tight">
                            {title}
                          </h3>
                          <p
                            className={`mt-1 text-sm leading-relaxed ${isAgency ? "text-white/85" : "text-[#132B3F]/70"}`}
                          >
                            {description}
                          </p>
                          <span
                            aria-hidden="true"
                            className={`absolute -bottom-2.5 left-5 h-4 w-4 rotate-45 border-b-2 border-r-2 ${
                              isAgency
                                ? "border-[#FF8A5C]/30 bg-[#FF8A5C]"
                                : "border-[#132B3F]/15 bg-white"
                            }`}
                          />
                        </div>
                        <p
                          className={`mt-3 text-[0.65rem] font-semibold text-muted-foreground ${isAgency ? "md:text-left" : "md:text-right"}`}
                        >
                          {index === steps.length - 1
                            ? readLabel
                            : deliveredLabel}
                        </p>
                      </div>
                    </div>
                  </ScrollStaggerItem>
                );
              },
            )}
          </div>

          <ScrollStaggerItem y={16}>
            <p className="mt-10 text-center rotate-3 w-fit mx-auto   gap-2 rounded-full bg-[#FFD84D] px-4 py-2 text-[0.65rem] font-extrabold uppercase tracking-[0.18em] text-[#132B3F] shadow-md">
              {footnote}
            </p>
          </ScrollStaggerItem>
        </div>
      </ScrollStagger>
    </section>
  );
}
