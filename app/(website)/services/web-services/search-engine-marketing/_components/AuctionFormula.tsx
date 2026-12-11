"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Squiggle } from "@/app/(website)/_components/Doodles";
import {
  AUCTION_CELLS,
  SEM_QUERY,
} from "@/lib/constant/search-engine-marketing";
import WorksheetHead from "./WorksheetHead";

const EASE = [0.22, 1, 0.36, 1] as const;

export type AuctionFormulaData = {
  headTitle: string;
  lead: string;
  note: string;
  formula: string;
  sheetLabel: string;
  query: typeof SEM_QUERY;
  slotLabel: string;
  cells: typeof AUCTION_CELLS;
  totalLabel: string;
  totalValue: string;
  sticker: string;
};

export const DEFAULT_DATA: AuctionFormulaData = {
  headTitle: "Every click is priced by a formula",
  lead: "You don’t win the top slot by paying the most. You win it by paying enough, for an ad that’s relevant enough.",
  note: "That’s the half we write.",
  formula: "bid × relevance = ad rank",
  sheetLabel: "Search auction — estimate",
  query: SEM_QUERY,
  slotLabel: "No. 1 slot",
  cells: AUCTION_CELLS,
  totalLabel: "Total",
  totalValue: "The click you pay for",
  sticker: "#Rank 1",
};

export default function AuctionFormula({
  data = DEFAULT_DATA,
}: {
  data?: AuctionFormulaData;
}) {
  const {
    headTitle,
    lead,
    note,
    formula,
    sheetLabel,
    query,
    slotLabel,
    cells,
    totalLabel,
    totalValue,
    sticker,
  } = data;
  const reduced = useReducedMotion();

  return (
    <section
      className="relative overflow-hidden border-t bg-[#132B3F] px-1 py-20 md:px-10 md:py-24"
      aria-label="The auction formula"
    >
      <WorksheetHead data={{ title: headTitle }} tone="navy" />

      <div className="relative mt-16 grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
        <div className="lg:col-span-5">
          <motion.p
            initial={reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -12% 0px" }}
            transition={
              reduced ? { duration: 0 } : { duration: 0.7, ease: EASE }
            }
            className="max-w-[24ch] text-[clamp(1.5rem,2.6vw,2.1rem)] leading-snug font-bold text-[#FFF4DE]"
          >
            {lead}
          </motion.p>
          <Squiggle aria-hidden="true" className="mt-6 w-36 text-[#FFD84D]" />
          <p className="mt-8 max-w-md leading-relaxed text-[#FFF4DE]/70">
            {note}
          </p>

          <p className="mt-10 border-t border-[#FFF4DE]/20 pt-5 font-mono text-[0.7rem] tracking-widest text-[#FFF4DE]/60">
            {formula}
          </p>
        </div>

        <motion.div
          initial={reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={{ duration: 0.9, delay: 0.15, ease: EASE }}
          className="relative mx-auto w-full max-w-xl lg:col-span-7 rotate-[-0.8deg]"
        >
          <div className="relative bg-[#FFFBF2] text-[#132B3F] shadow-[0_50px_100px_-40px_rgba(0,0,0,0.6)]">
            <div className="flex items-baseline justify-between gap-4 border-b-2 border-dashed border-[#132B3F]/20 px-6 py-5 md:px-8">
              <div>
                <p className="font-mono text-[0.6rem] tracking-[0.2em] text-[#132B3F]/55 uppercase">
                  {sheetLabel}
                </p>
                <p className="mt-1.5 font-mono text-sm font-bold">{query}</p>
              </div>
              <p className="shrink-0 font-mono text-[0.6rem] tracking-[0.16em] text-[#132B3F]/55 uppercase">
                {slotLabel}
              </p>
            </div>

            {cells.map(({ term, caption, detail }, index) => (
              <motion.div
                key={term}
                initial={reduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                transition={
                  reduced
                    ? { duration: 0 }
                    : { duration: 0.55, delay: 0.45 + index * 0.14, ease: EASE }
                }
                className="border-b border-dashed border-[#132B3F]/15 px-6 py-5 md:px-8"
              >
                <div className="flex items-baseline gap-4">
                  <span className="w-6 shrink-0 font-mono text-[0.65rem] tabular-nums text-[#132B3F]/45">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="flex-1 text-lg font-bold tracking-tight">
                    {term}
                  </h3>
                </div>
                <p className="mt-1.5 pl-10 text-sm leading-relaxed font-semibold text-[#C2521F]">
                  {caption}
                </p>
                <p className="mt-1.5 pl-10 text-sm leading-relaxed text-[#132B3F]/75">
                  {detail}
                </p>
              </motion.div>
            ))}

            <div className="flex items-baseline justify-between gap-4 px-6 py-5 md:px-8">
              <span className="font-mono text-[0.6rem] tracking-[0.2em] text-[#132B3F]/55 uppercase">
                {totalLabel}
              </span>
              <span className="text-right text-lg font-black tracking-tight text-[#132B3F]">
                {totalValue}
              </span>
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-2 left-6 flex w-[42%] items-center justify-between opacity-40 md:left-8"
            >
              {Array.from({ length: 28 }).map((_, i) => (
                <span
                  key={i}
                  className="block h-3 w-px bg-[#132B3F]"
                  style={{ opacity: i % 3 === 0 ? 0.9 : 0.45 }}
                />
              ))}
            </div>
          </div>

          <motion.span
            initial={
              reduced
                ? { opacity: 1, scale: 1, rotate: 0 }
                : { opacity: 0, scale: 1.35, rotate: 2 }
            }
            whileInView={{ opacity: 1, scale: 1, rotate: -7 }}
            viewport={{ once: true }}
            transition={
              reduced
                ? { duration: 0 }
                : { duration: 0.35, delay: 1.15, ease: [0.34, 1.4, 0.64, 1] }
            }
            className="absolute top-16 -right-2 z-10 rounded-sm border-[2.5px] border-[#FF8A5C] px-3 py-1 font-mono text-[0.7rem] font-bold tracking-[0.18em] text-[#C2521F] uppercase"
          >
            {sticker}
          </motion.span>
        </motion.div>
      </div>
    </section>
  );
}
