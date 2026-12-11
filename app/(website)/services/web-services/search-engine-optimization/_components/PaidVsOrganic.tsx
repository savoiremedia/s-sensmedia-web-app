"use client";

import { motion, useReducedMotion } from "framer-motion";
import { PAID_VS_ORGANIC } from "@/lib/constant/search-engine-optimization";
import { cn } from "@/lib/utils";
import LedgerHead from "./LedgerHead";

const EASE = [0.22, 1, 0.36, 1] as const;

export type PaidVsOrganicData = {
  headTitle: string;
  headSupport: string;
  paidLabel: string;
  paidTitle: string;
  organicLabel: string;
  organicTitle: string;
  rows: typeof PAID_VS_ORGANIC;
};

export const DEFAULT_DATA: PaidVsOrganicData = {
  headTitle: "Where paid search ends, this keeps working",
  headSupport:
    "We run both, and we’ll tell you which one your business needs more of right now. Usually it’s both - paid for the near term, organic for everything after.",
  paidLabel: "paid search",
  paidTitle: "Bought visibility",
  organicLabel: "organic search",
  organicTitle: "Pages you own outright",
  rows: PAID_VS_ORGANIC,
};

export default function PaidVsOrganic({
  data = DEFAULT_DATA,
}: {
  data?: PaidVsOrganicData;
}) {
  const {
    headTitle,
    headSupport,
    paidLabel,
    paidTitle,
    organicLabel,
    organicTitle,
    rows,
  } = data;
  const reduced = useReducedMotion();

  return (
    <section
      className="relative overflow-hidden border-t md:bg-[#EEF2E6] py-20 md:px-10 md:py-24"
      aria-label="Paid versus organic"
    >
      <LedgerHead data={{ title: headTitle, support: headSupport }} />

      <div className="mt-14 lg:mx-8 lg:rounded-lg lg:overflow-hidden lg:border lg:border-[#CFD8C6] lg:shadow-sm">
        <div className="grid md:grid-cols-[1fr_1fr] gap-0">
          <div className="px-5 py-4 bg-[#F5F8F0] border-b-2 border-[#16261B]/10 md:border-b-0 md:border-r-2 md:border-[#CFD8C6]">
            <span className="block font-mono text-[0.65rem] tracking-[0.22em] text-[#75857A] uppercase">
              {paidLabel}
            </span>
            <span className="mt-1.5 block text-[0.95rem] font-bold text-[#47594B] leading-snug">
              {paidTitle}
              <span
                aria-hidden="true"
                className="ml-2 inline-block w-1.5 h-1.5 rounded-full bg-[#FF8A5C] align-middle"
              />
            </span>
          </div>
          <div className="px-5 py-4 bg-[#EEF2E6] border-l-2 border-[#2F7D46] md:border-l-4">
            <span className="block font-mono text-[0.65rem] tracking-[0.22em] text-[#2F7D46] uppercase">
              {organicLabel}
            </span>
            <span className="mt-1.5 block text-[0.95rem] font-black text-[#16261B] leading-snug">
              {organicTitle}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-8 lg:mx-8 lg:rounded-lg lg:overflow-hidden lg:border lg:border-[#CFD8C6] lg:shadow-sm">
        <div className="divide-y divide-[#CFD8C6]/60">
          {rows.map(({ dimension, paid, organic }, index) => {
            const isLast = index === rows.length - 1;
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
                  "grid grid-cols-1 gap-4 px-5 py-6 md:grid-cols-[1fr_1fr_1fr] md:gap-6 md:px-8 lg:py-7",
                  !isLast ? "border-b border-[#CFD8C6]/60" : "",
                )}
              >
                <span className="text-sm font-bold text-[#16261B] md:col-span-1 md:pt-0.5">
                  {dimension}
                </span>
                <span className="text-sm leading-relaxed text-[#47594B] md:col-span-1 md:pt-0.5">
                  {paid}
                </span>
                <span className="text-sm leading-relaxed font-medium text-[#2F7D46] md:col-span-1 md:pt-0.5">
                  {organic}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
