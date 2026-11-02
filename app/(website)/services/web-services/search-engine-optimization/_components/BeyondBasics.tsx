"use client";

import { motion, useReducedMotion } from "framer-motion";
import { BEYOND_BASES } from "@/lib/constant/search-engine-optimization";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function BeyondBasics() {
  const reduced = useReducedMotion();

  return (
    <section
      className="relative overflow-hidden border-t bg-[#EEF2E6] py-20 md:px-10 md:py-24"
      aria-label="Beyond the basics"
    >
        <div className="">
          
          <div className="md:col-span-10 md:border-t-2 md:pt-4 md:border-[#16261B]">
            <h2 className="max-w-[24ch] text-balance text-[clamp(2rem,4.4vw,3.4rem)] leading-[1.04] font-black tracking-[-0.02em] text-[#16261B]">
              Beyond the basics
            </h2>
            <p className="mt-5 max-w-[56ch] leading-relaxed text-[#47594B]">
              Three specialised services, for when the fundamentals are already
              handled and you want the edge.
            </p>
          </div>
        </div>

        <div className="mt-14 grid gap-0 divide-y divide-[#CFD8C6]/60 md:mt-16">
          {BEYOND_BASES.map(({ title, detail }, index) => {
            const isLast = index === BEYOND_BASES.length - 1;
            return (
              <motion.div
                key={title}
                initial={reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                transition={
                  reduced
                    ? { duration: 0 }
                    : { duration: 0.6, delay: 0.12 + index * 0.1, ease: EASE }
                }
                className="relative py-8 last:pb-0 md:py-10"
              >
                <span
                  className="absolute left-[-6px] top-1/2 -translate-y-1/2 font-black text-[clamp(2rem,5vw,4rem)] leading-none tabular-nums text-[#2F7D46]/15"
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="relative z-10 pr-4 md:pr-0">
                  <h3 className="max-w-[44ch] text-[clamp(1.25rem,1.8vw,1.5rem)] leading-tight font-bold tracking-tight text-[#16261B]">
                    {title}
                  </h3>
                  <p className="mt-3 max-w-[50ch] leading-relaxed text-[#47594B]">
                    {detail}
                  </p>
                  {!isLast && (
                    <span className="block mt-6 h-[1px] w-full bg-[#16261B]/10" aria-hidden="true" />
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
    </section>
  );
}
