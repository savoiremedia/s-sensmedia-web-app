"use client";

import { motion, useReducedMotion } from "framer-motion";
import LedgerHead from "./LedgerHead";
import { PAID_VS_ORGANIC } from "@/lib/constant/search-engine-optimization";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function PaidVsOrganic() {
  const reduced = useReducedMotion();

  return (
    <section
      className="relative overflow-hidden border-t bg-[#EEF2E6] py-20 md:px-10 md:py-24"
      aria-label="Paid versus organic"
    >
     
        <LedgerHead
          
          title="Where paid search ends, this keeps working"
          support="We run both, and we&rsquo;ll tell you which one your business needs more of right now. Usually it&rsquo;s both - paid for the near term, organic for everything after."
        />

        {/* header strip */}
        <div className="mt-14 border-t border-[#CFD8C6]/60 md:grid md:grid-cols-[1fr_1fr] md:gap-6">
          <div className="px-4 py-3 md:px-6 md:py-4">
            <span className="block font-mono text-[0.7rem] tracking-[0.16em] text-[#75857A] uppercase">
              paid search
            </span>
            <span className="mt-1 block text-[0.85rem] font-semibold text-[#47594B]">
              Bought visibility
            </span>
          </div>
          <div className="px-4 py-3 border-l border-[#CFD8C6]/60 md:border-t-0 md:border-l-4 border-[#2F7D46] bg-[#F5F8F0] md:px-6 md:py-4">
            <span className="block font-mono text-[0.7rem] tracking-[0.16em] text-[#2F7D46] uppercase">
              organic search
            </span>
            <span className="mt-1 block text-[0.85rem] font-bold text-[#16261B]">
              Pages you own outright
            </span>
          </div>
        </div>

        {/* rows */}
        <div className="mt-8 md:mt-10">
          {PAID_VS_ORGANIC.map(({ dimension, paid, organic }, index) => {
            const isLast = index === PAID_VS_ORGANIC.length - 1;
            return (
              <motion.div
                key={dimension}
                initial={reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                transition={
                  reduced
                    ? { duration: 0 }
                    : { duration: 0.55, delay: 0.15 + index * 0.09, ease: EASE }
                }
                className={cn(
                  "flex flex-col gap-3 border-t border-[#CFD8C6]/50 pt-4 last:pb-4 md:flex-row md:gap-0 md:grid-cols-[1fr_1fr_1fr] md:px-6 md:py-6 md:items-start last:border-b-0",
                  !isLast ? "border-b border-[#CFD8C6]/50" : "",
                )}
              >
                <span
                  className={cn(
                    "text-sm font-medium text-[#16261B] md:px-4 md:py-2 md:text-base md:border-r border-[#CFD8C6]/40",
                    index === 0 ? "md:pt-4" : "",
                  )}
                >
                  {dimension}
                </span>

                <span
                  className={cn(
                    "text-sm leading-relaxed text-[#47594B] md:px-4 md:py-2 md:border-r border-[#CFD8C6]/40 bg-[#FFFFFF] md:bg-transparent",
                    index === 0 ? "md:pt-4" : "",
                  )}
                >
                  {paid}
                </span>

                <span
                  className={cn(
                    "text-sm leading-relaxed font-medium text-[#2F7D46] md:px-4 md:py-2 bg-[#EEF2E6] md:bg-transparent",
                    index === 0 ? "md:pt-4" : "",
                  )}
                >
                  {organic}
                </span>
              </motion.div>
            );
          })}
        </div>

    </section>
  );
}
