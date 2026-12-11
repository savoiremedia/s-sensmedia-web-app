"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  DoodleLayer,
  Halftone,
  PlusGrid,
  SketchArrow,
} from "@/app/(website)/_components/Doodles";
import {
  NEGATIVE_KEYWORDS,
  TARGET_CONTROLS,
} from "@/lib/constant/search-engine-marketing";
import { cn } from "@/lib/utils";
import WorksheetHead from "./WorksheetHead";

const EASE = [0.22, 1, 0.36, 1] as const;

export type TargetingControlsData = {
  headTitle: string;
  headSupport: string;
  chip: string;
  barLabel: string;
  barStatus: string;
  controls: typeof TARGET_CONTROLS;
  arrow: string;
  stopHeading: string;
  stopDescription: string;
  stopFootnote: string;
  keywords: typeof NEGATIVE_KEYWORDS;
};

export const DEFAULT_DATA: TargetingControlsData = {
  headTitle: "You decide who's worth paying for",
  headSupport:
    "Spend follows intent, not volume. Most of the savings we find come from the searches we turn off, not the ones we add.",
  chip: "four dials · one rule",
  barLabel: "campaign settings",
  barStatus: "live — mumbai · office chairs",
  controls: TARGET_CONTROLS,
  arrow: "→",
  stopHeading: "the stop list — never billed",
  stopDescription:
    "Searches that can’t end in a sale are crossed off at the keyword level — so they can never spend.",
  stopFootnote: "every crossed-off search is budget kept",
  keywords: NEGATIVE_KEYWORDS,
};

export default function TargetingControls({
  data = DEFAULT_DATA,
}: {
  data?: TargetingControlsData;
}) {
  const {
    headTitle,
    headSupport,
    chip,
    barLabel,
    barStatus,
    controls,
    arrow,
    stopHeading,
    stopDescription,
    stopFootnote,
    keywords,
  } = data;
  const reduced = useReducedMotion();

  return (
    <section
      className="relative overflow-hidden border-t py-20 md:px-10 md:py-24"
      aria-label="Targeting controls"
    >
      <DoodleLayer>
        <PlusGrid className="absolute bottom-10 left-[3%] hidden size-12 text-[#132B3F]/12 xl:block" />
        <Halftone className="absolute top-16 right-0 hidden size-16 text-[#132B3F]/10 lg:block" />
      </DoodleLayer>

      <WorksheetHead data={{ title: headTitle, support: headSupport }} />

      <div className="relative mt-14 grid gap-10 md:mt-16 lg:grid-cols-12 lg:items-start lg:gap-12">
        <motion.div
          initial={reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={
            reduced ? { duration: 0 } : { duration: 0.75, ease: EASE }
          }
          className="lg:col-span-8 lg:col-start-5"
        >
          <div className="relative rounded-xl border-2 border-[#132B3F]/15 bg-white shadow-[0_40px_90px_-55px_rgba(19,43,63,0.5)]">
            <motion.span
              initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={
                reduced
                  ? { duration: 0 }
                  : { duration: 0.4, delay: 0.7, ease: EASE }
              }
              className="absolute -top-5 left-6 z-10 rotate-[-2.5deg] rounded-sm border-2 border-[#132B3F] bg-[#FFD84D] px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#132B3F] shadow-md"
            >
              {chip}
            </motion.span>

            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#132B3F]/15 px-5 py-3.5 md:px-8">
              <span className="font-mono text-[0.65rem] tracking-[0.18em] text-[#132B3F]/60 lowercase">
                {barLabel}
              </span>
              <span className="flex items-center gap-2 font-mono text-[0.62rem] tracking-[0.14em] text-[#132B3F]/55 lowercase">
                <span aria-hidden="true" className="relative flex size-1.5">
                  <span className="motion-reduce:animate-none absolute inline-flex size-full animate-ping rounded-full bg-[#FF8A5C]/60" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-[#FF8A5C]" />
                </span>
                {barStatus}
              </span>
            </div>

            <div>
              {controls.map(({ label, options, active }, index) => (
                <motion.div
                  key={label}
                  initial={
                    reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                  transition={
                    reduced
                      ? { duration: 0 }
                      : {
                          duration: 0.55,
                          delay: 0.12 + index * 0.12,
                          ease: EASE,
                        }
                  }
                  className={cn(
                    "group relative px-5 py-6 transition-colors duration-300 hover:bg-[#FBF6EA] md:px-8 md:py-7 motion-reduce:transition-none",
                    index > 0 && "border-t border-dashed border-[#132B3F]/15",
                  )}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 md:flex-nowrap">
                    <div className="flex items-center gap-4">
                      <span
                        aria-hidden="true"
                        className="font-mono text-[1.35rem] leading-none font-black tracking-tight text-[#FF8A5C] tabular-nums"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h3 className="text-[1.05rem] font-bold tracking-tight text-[#132B3F]">
                        {label}
                      </h3>
                    </div>
                    <span className="font-mono text-[0.65rem] tracking-[0.12em] text-[#132B3F]/45 lowercase">
                      {arrow} {options[active]}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1 rounded-xl border border-[#132B3F]/15 bg-[#FFF4DE]/50 p-1.5 transition-colors duration-300 group-hover:border-[#132B3F]/25 motion-reduce:transition-none">
                    {options.map((option, optionIndex) => {
                      const on = optionIndex === active;
                      return (
                        <span
                          key={option}
                          className={cn(
                            "flex flex-1 basis-[calc(50%-0.5rem)] items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-[0.72rem] font-semibold tracking-[0.02em] transition-colors duration-150 sm:basis-auto motion-reduce:transition-none",
                            on
                              ? "bg-[#132B3F] text-[#FFF4DE] shadow-[inset_0_2px_3px_rgba(0,0,0,0.3)]"
                              : "text-[#132B3F]/55 hover:bg-white hover:text-[#132B3F]",
                          )}
                        >
                          {on ? (
                            <span
                              aria-hidden="true"
                              className="size-1.5 rounded-full bg-[#FFD84D]"
                            />
                          ) : null}
                          {option}
                        </span>
                      );
                    })}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={
            reduced
              ? { duration: 0 }
              : { duration: 0.7, delay: 0.25, ease: EASE }
          }
          className="relative lg:col-span-4 lg:col-start-1 lg:row-start-1 lg:pr-2"
        >
          <SketchArrow
            aria-hidden="true"
            className="absolute -right-10 top-16 hidden size-9 rotate-[24deg] text-[#C2521F]/80 lg:block"
          />

          <div className="relative overflow-hidden rounded-xl bg-[#132B3F] p-6 shadow-[0_40px_80px_-45px_rgba(19,43,63,0.65)] md:p-7">
            <p className="flex uppercase items-center gap-2.5 font-mono text-[0.65rem] font-semibold  text-[#FFF4DE]/70 ">
              {stopHeading}
            </p>
            <p className="mt-3 text-[1.05rem] leading-relaxed text-[#FFF4DE]/70">
              {stopDescription}
            </p>

            <div className="mt-5 flex flex-wrap items-baseline gap-x-5 gap-y-3.5">
              {keywords.map((keyword, index) => (
                <motion.span
                  key={keyword}
                  initial={reduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                  transition={
                    reduced
                      ? { duration: 0 }
                      : {
                          duration: 0.35,
                          delay: 0.45 + index * 0.07,
                          ease: EASE,
                        }
                  }
                  className="relative font-mono text-[0.95rem] font-semibold text-[#FFF4DE]/80"
                >
                  {keyword}
                  <motion.span
                    aria-hidden="true"
                    initial={reduced ? { scaleX: 1 } : { scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                    transition={
                      reduced
                        ? { duration: 0 }
                        : {
                            duration: 0.35,
                            delay: 0.6 + index * 0.07,
                            ease: EASE,
                          }
                    }
                    className="absolute -left-1.5 -right-1.5 top-1/2 h-[3px] origin-left -rotate-2 rounded-full bg-[#FF8A5C]"
                  />
                </motion.span>
              ))}
            </div>

            <p className="mt-7 border-t border-dashed border-[#FFF4DE]/20 pt-4 font-mono text-[0.65rem] tracking-widest text-[#FFF4DE]/55 lowercase">
              {stopFootnote}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
