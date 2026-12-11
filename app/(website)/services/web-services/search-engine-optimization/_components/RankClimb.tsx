"use client";

import { motion, useReducedMotion } from "framer-motion";
import { RANK_CLIMB } from "@/lib/constant/search-engine-optimization";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

// viewBox is 700 x 520
const YS = [447, 291, 156, 72] as const;

export type RankClimbData = {
  chip: string;
  heading: string;
  description: string;
  climb: typeof RANK_CLIMB;
  footnote: string;
};

export const DEFAULT_DATA: RankClimbData = {
  chip: "growth curve",
  heading: "What the first eight months tend to look like",
  description:
    "SEO is a curve, not a switch. Nothing much happens in month one - then the work starts compounding, and it keeps going after you stop paying anyone. The best company in Ambernath for SEO.",
  climb: RANK_CLIMB,
  footnote:
    "This is the part ads can’t do. Position one compounds - you stop paying for the click once you own the page.",
};

export default function RankClimb({
  data = DEFAULT_DATA,
}: {
  data?: RankClimbData;
}) {
  const { chip, heading, description, climb, footnote } = data;
  const reduced = useReducedMotion();

  const XS = climb.map((_, i) => (i / (climb.length - 1)) * 700);

  // cubic curve through all four points
  const [x0, x1, x2, x3] = XS;
  const [y0, y1, y2, y3] = YS;
  const path = `M${x0} ${y0} C ${x0} ${y0}, ${x1 - 70} ${y1}, ${x1} ${y1} S ${x2 + 70} ${y2}, ${x2} ${y2} S ${x3 - 35} ${y3}, ${x3} ${y3}`;

  return (
    <section
      className="relative overflow-hidden border-t bg-[#12241A] px-5 py-20 md:px-10 md:py-24"
      aria-label="The rank climb"
    >
      <div className="mx-auto mt-14 max-w-5xl md:mt-16 lg:max-w-[90ch]">
        <motion.div
          initial={reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
          className="relative"
        >
          <span
            aria-hidden="true"
            className="absolute -top-8 left-0 rotate-[-3deg] rounded-[2px] border border-[#A9D96B]/30 bg-[#A9D96B]/10 px-3 py-1 font-mono text-[0.65rem] font-semibold uppercase tracking-tight text-[#A9D96B] shadow-lg"
          >
            {chip}
          </span>

          <h2 className="max-w-[26ch] text-balance text-[clamp(2rem,4.4vw,3.4rem)] leading-[1.04] font-black tracking-[-0.02em] text-[#F1F4E9]">
            {heading}
          </h2>
          <p className="mt-5 max-w-[48ch] leading-relaxed text-[#F1F4E9]/70">
            {description}
          </p>

          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={
              reduced
                ? { duration: 0 }
                : { duration: 0.9, delay: 0.35, ease: EASE }
            }
            className="relative mt-12 md:mt-16 overflow-x-auto sm:overflow-visible scrollbar-hide "
          >
            <div className="relative w-full  mx-auto">
              <svg
                aria-hidden="true"
                className="w-full  "
                viewBox="0 0 700 520"
                preserveAspectRatio="xMidYMid meet"
              >
                <g stroke="#1E3A2F" stroke-width="1">
                  <line x1="60" x2="660" y1="280" y2="280" />
                  <line x1="60" x2="660" y1="140" y2="140" />
                  <line x1="60" x2="660" y1="420" y2="420" />
                </g>

                <motion.path
                  d={path}
                  strokeDasharray="2000"
                  initial={
                    reduced
                      ? { strokeDashoffset: 0 }
                      : { strokeDashoffset: 2000 }
                  }
                  whileInView={
                    reduced ? { strokeDashoffset: 0 } : { strokeDashoffset: 0 }
                  }
                  viewport={{ once: true }}
                  transition={
                    reduced
                      ? { duration: 0 }
                      : { duration: 1.4, delay: 0.6, ease: [0.25, 1, 0.5, 1] }
                  }
                  stroke="#A9D96B"
                  strokeWidth={3}
                  fill="none"
                  strokeLinecap="round"
                />

                {XS.map((x, i) => (
                  <motion.circle
                    key={i}
                    cx={x}
                    cy={YS[i]}
                    r={reduced ? 7 : 0}
                    initial={reduced ? { r: 7 } : { r: 0 }}
                    whileInView={{ r: 7 }}
                    viewport={{ once: true }}
                    transition={
                      reduced
                        ? { duration: 0 }
                        : { duration: 0.35, delay: 0.65 + i * 0.16, ease: EASE }
                    }
                    fill="#F1F4E9"
                    stroke="#A9D96B"
                    strokeWidth={2}
                  />
                ))}
              </svg>

              <div className="mt-10 flex flex-col gap-8 md:flex-row md:justify-between md:gap-10 md:px-2">
                {climb.map(({ month, position }, i) => {
                  const isTop = position === "1";
                  return (
                    <motion.div
                      key={month}
                      initial={
                        reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }
                      }
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={
                        reduced
                          ? { duration: 0 }
                          : {
                              duration: 0.45,
                              delay: 1.0 + i * 0.12,
                              ease: EASE,
                            }
                      }
                      className="relative flex px-12 py-4 flex-col justify-center items-center"
                    >
                      <span
                        className={cn(
                          "block text-[clamp(2rem,5vw,4rem)] leading-none font-black tracking-tight tabular-nums",
                          isTop ? "text-[#A9D96B]" : "text-[#F1F4E9]",
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className={cn(
                            "absolute inset-0 pointer-events-none rounded-md",
                            isTop ? "bg-[#A9D96B]/15" : "bg-[#1E3A2F]/60",
                          )}
                        />
                        <span className="relative z-10 tece">{position}</span>
                      </span>
                      <p
                        className={cn(
                          "mt-2 font-mono text-[0.7rem] font-medium tracking-[0.12em] uppercase",
                          isTop ? "text-[#A9D96B]" : "text-[#F1F4E9]/60",
                        )}
                      >
                        {month}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          <motion.span
            initial={reduced ? { opacity: 1 } : { opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={
              reduced
                ? { duration: 0 }
                : { duration: 0.4, delay: 1.6, ease: EASE }
            }
            className="block mt-8  mx-auto  font-mono text-[0.85rem] leading-relaxed text-[#F1F4E9]/75 md:text-[1rem] md:mt-10"
          >
            {footnote}
          </motion.span>
        </motion.div>
      </div>
    </section>
  );
}
