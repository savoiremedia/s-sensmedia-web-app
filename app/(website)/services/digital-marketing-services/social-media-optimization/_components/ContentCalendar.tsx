"use client";

import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  DoodleLayer,
  SketchArrow,
  Sparkle,
} from "@/app/(website)/_components/Doodles";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import {
  CALENDAR_DAYS,
  SAMPLE_WEEK,
} from "@/lib/constant/social-media-optimization";
import { cn } from "@/lib/utils";

/** sticker color per content type */
const CHIP_STYLE: Record<string, string> = {
  Reel: "bg-[#FF8A5C] text-white border-[#FF8A5C] shadow-[#FF8A5C]/30",
  Story: "bg-[#FFD84D] text-[#132B3F] border-[#FFD84D] shadow-[#FFD84D]/40",
  Post: "bg-[#132B3F] text-[#FFF4DE] border-[#132B3F] shadow-[#132B3F]/30",
  Carousel:
    "bg-[#FFF4DE] text-[#132B3F] border-[#132B3F]/25 shadow-[#132B3F]/15",
};

const CHIP_TILT = ["-rotate-1", "rotate-1", "rotate-2", "-rotate-2"];

const BEST_DAY = "Wed";

export type ContentCalendarData = {
  eyebrow: string;
  kicker: string;
  heading: string;
  description: string;
  sheetTitle: string;
  sheetStatus: string;
  calendarDays: typeof CALENDAR_DAYS;
  sampleWeek: typeof SAMPLE_WEEK;
  bestDay: typeof BEST_DAY;
  tip: string;
  footnote: string;
};

export const DEFAULT_DATA: ContentCalendarData = {
  eyebrow: "Planner",
  kicker: "the week, mapped",
  heading: "Consistency, planned in advance",
  description:
    "Regularity is what makes optimization work - so every week of content is mapped before it is published. Here’s how one looks.",
  sheetTitle: "week 38 · content plan",
  sheetStatus: "draft → scheduled",
  calendarDays: CALENDAR_DAYS,
  sampleWeek: SAMPLE_WEEK,
  bestDay: BEST_DAY,
  tip: "your best posting window — we schedule around it",
  footnote:
    "A sample content week - color-coded sticker means the post is scheduled.",
};

export default function ContentCalendar({
  data = DEFAULT_DATA,
}: {
  data?: ContentCalendarData;
}) {
  const {
    eyebrow,
    kicker,
    heading,
    description,
    sheetTitle,
    sheetStatus,
    calendarDays,
    sampleWeek,
    bestDay,
    tip,
    footnote,
  } = data;
  const sheetRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sheetRef, { once: true, amount: 0.3 });

  return (
    <section className="relative overflow-hidden border-t py-16 md:px-10 md:py-20 bg-[#FFFDF8]">
      <DoodleLayer>
        <Sparkle
          aria-hidden="true"
          className="absolute top-10 right-[8%] hidden size-11 text-[#FFD84D]/25 lg:block"
        />
      </DoodleLayer>

      <ScrollStagger className="relative">
        <ScrollStaggerItem y={20}>
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex -rotate-1 items-center gap-2 rounded-full bg-[#FF8A5C] px-3 py-1.5 text-[0.65rem] font-extrabold tracking-[0.18em] text-white uppercase shadow-md">
              <Sparkle aria-hidden="true" className="size-3" /> {eyebrow}
            </span>
            <span className="text-sm font-semibold text-muted-foreground">
              {kicker}
            </span>
          </div>
          <h2 className="mt-5 max-w-2xl text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight">
            {heading}
          </h2>
          <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
            {description}
          </p>
        </ScrollStaggerItem>

        <ScrollStaggerItem y={26}>
          <div ref={sheetRef} className="relative mt-12 ">
            <div
              aria-hidden="true"
              className="absolute -top-4 left-1/2 z-10 h-8 w-40 -translate-x-1/2 -rotate-2 bg-[repeating-linear-gradient(45deg,#FF8A5C_0_8px,#FFD84D_8px_16px)] opacity-85 shadow-sm"
            />

            <div className="rotate-[-0.6deg] rounded-2xl border border-[#132B3F]/12 bg-white p-3 shadow-[0_18px_40px_-20px_rgba(19,43,63,0.35)] transition-transform duration-300 hover:rotate-0 motion-reduce:transition-none md:p-5">
              <div className="flex items-baseline justify-between px-1 pb-3">
                <span className="text-[0.65rem] font-black tracking-[0.22em] text-[#132B3F]/60 uppercase">
                  {sheetTitle}
                </span>
                <span className="text-[0.6rem] font-bold tracking-wider text-[#FF8A5C] uppercase">
                  {sheetStatus}
                </span>
              </div>

              <div className="overflow-hidden rounded-xl border border-[#132B3F]/12">
                <div className="grid grid-cols-7 border-b border-[#132B3F]/12 bg-[#FFF4DE]/70">
                  {calendarDays.map((day) => (
                    <div
                      key={day}
                      className={cn(
                        "px-1.5 py-3 text-center text-[11px] font-extrabold tracking-wider uppercase md:text-sm",
                        day === bestDay
                          ? "bg-[#FFD84D]/40 text-[#132B3F]"
                          : "text-[#132B3F]/55",
                      )}
                    >
                      {day}
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-7">
                  {sampleWeek.map(({ day, items }, index) => (
                    <div
                      key={day}
                      className={cn(
                        "relative min-h-24 p-1.5 md:min-h-32 md:p-2.5",
                        index < calendarDays.length - 1 &&
                          "border-r border-[#132B3F]/10",
                        day === bestDay && "bg-[#FFD84D]/10",
                      )}
                    >
                      {day === bestDay ? (
                        <span
                          aria-hidden="true"
                          className={cn(
                            "absolute inset-x-0 top-0 h-full bg-[#FFD84D]/25",
                            inView && "highlighter-swipe",
                          )}
                          style={{
                            animationDelay: "0.5s",
                            clipPath: inView ? undefined : "inset(0 100% 0 0)",
                          }}
                        />
                      ) : null}
                      <ul className="relative space-y-1.5">
                        {items.map((item, i) => (
                          <li
                            key={item}
                            className={cn(
                              "inline-flex w-full items-center gap-1 rounded-lg border px-1.5 py-1 text-[10px] font-extrabold tracking-wide shadow-sm md:px-2 md:py-1.5 md:text-xs",
                              CHIP_STYLE[item] ?? CHIP_STYLE.Post,
                              CHIP_TILT[(index + i) % CHIP_TILT.length],
                            )}
                          >
                            <span
                              aria-hidden="true"
                              className="size-1.5 shrink-0 rounded-full bg-current opacity-70"
                            />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-3 flex items-center gap-2 px-1 text-[#132B3F]/55">
                <SketchArrow
                  aria-hidden="true"
                  className="size-7 shrink-0 text-[#FF8A5C] -scale-x-100"
                />
                <span className="text-[0.7rem] font-bold italic">{tip}</span>
              </div>
            </div>

            <p className="mt-4 text-center text-xs text-muted-foreground">
              {footnote}
            </p>
          </div>
        </ScrollStaggerItem>
      </ScrollStagger>
    </section>
  );
}
