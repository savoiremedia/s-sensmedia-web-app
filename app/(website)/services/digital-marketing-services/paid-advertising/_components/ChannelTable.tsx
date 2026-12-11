"use client";

import { motion, useReducedMotion } from "framer-motion";
import CountUp from "@/app/(website)/_components/CountUp";
import {
  DoodleLayer,
  Megaphone,
  PriceTag,
  Target,
} from "@/app/(website)/_components/Doodles";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import { CHANNELS } from "@/lib/constant/paid-advertising";
import { cn } from "@/lib/utils";

const LOT_ACCENTS = [
  "bg-white text-pink-500",
  "bg-blue-500 text-white",
  "bg-linear-to-br from-red-500 via-pink-600 to-indigo-800 text-white",
  "bg-red-500 text-white",
  "bg-[#FF8A5C] text-white",
  "bg-[#FFD84D] text-primary",
];

const STATUS_STYLE: Record<string, string> = {
  Live: "bg-[#FF8A5C]/15 text-[#FF8A5C] border-[#FF8A5C]/40",
  Testing: "bg-[#FFD84D]/15 text-[#FFD84D] border-[#FFD84D]/40",
  Queued: "bg-[#FFF4DE]/10 text-[#FFF4DE]/70 border-[#FFF4DE]/30",
};

export type ChannelTableData = {
  eyebrow: string;
  kicker: string;
  heading: string;
  tableHeaders: {
    lot: string;
    channel: string;
    bestFor: string;
    bid: string;
    fit: string;
    status: string;
  };
  channels: typeof CHANNELS;
  footnote: string;
  liveLabel: string;
  totalLabel: string;
};

export const DEFAULT_DATA: ChannelTableData = {
  eyebrow: "Channels",
  kicker: "live bid board",
  heading: "Where we put your ads",
  tableHeaders: {
    lot: "Lot",
    channel: "Channel",
    bestFor: "Best for",
    bid: "Bid",
    fit: "Fit",
    status: "Status",
  },
  channels: CHANNELS,
  footnote: "Budget placed by research — not hope",
  liveLabel: "live",
  totalLabel: "total",
};

export default function ChannelTable({
  data = DEFAULT_DATA,
}: {
  data?: ChannelTableData;
}) {
  const {
    eyebrow,
    kicker,
    heading,
    tableHeaders,
    channels,
    footnote,
    liveLabel,
    totalLabel,
  } = data;
  const reduced = useReducedMotion();
  const ticker = channels
    .map((c) => `${c.channel.toUpperCase()} ${c.bid} ${c.unit} ▲`)
    .join("  ·  ");

  return (
    <section className="relative overflow-hidden border-t py-16 md:px-10 md:py-20 bg-[#132B3F]">
      <DoodleLayer>
        <Target
          aria-hidden="true"
          className="absolute top-10 left-[6%] hidden size-12 text-[#FF8A5C]/15 lg:block"
        />
        <Megaphone
          aria-hidden="true"
          className="absolute bottom-8 right-[6%] hidden size-10 text-[#FFF4DE]/10 lg:block rotate-15"
        />
      </DoodleLayer>

      <ScrollStagger className="relative">
        <ScrollStaggerItem y={20}>
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex -rotate-1 items-center gap-2 rounded-full bg-[#FF8A5C] px-3 py-1.5 text-[0.65rem] font-extrabold tracking-[0.18em] text-white uppercase shadow-md">
              <Target aria-hidden="true" className="size-3" /> {eyebrow}
            </span>
            <span className="text-sm font-semibold text-[#FFF4DE]/60">
              {kicker}
            </span>
          </div>
          <h2 className="mt-5 text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight text-balance text-[#FFF4DE]">
            {heading}
          </h2>
        </ScrollStaggerItem>

        <ScrollStaggerItem y={14}>
          <div className="relative mt-8 overflow-hidden border-y-2 border-[#FFF4DE]/15 bg-[#0E2233] py-3">
            <div
              aria-hidden="true"
              className="flex w-max text-[0.7rem] font-extrabold tracking-[0.2em] whitespace-nowrap text-[#FFD84D] uppercase motion-reduce:paused"
              style={{
                animation: reduced
                  ? "none"
                  : "brand-marquee 28s linear infinite",
              }}
            >
              <span className="shrink-0">{`${ticker}  ·  `}</span>
              <span className="shrink-0">{`${ticker}  ·  `}</span>
              <span className="shrink-0">{`${ticker}  ·  `}</span>
              <span className="shrink-0">{`${ticker}  ·  `}</span>
            </div>
            <span className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-linear-to-r from-[#0E2233] to-transparent" />
            <span className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-linear-to-l from-[#0E2233] to-transparent" />
          </div>
        </ScrollStaggerItem>

        <ScrollStaggerItem y={26}>
          <div className="mt-8 ">
            <div className="hidden border-b border-[#FFF4DE]/15 px-2 pb-2.5 lg:flex lg:items-center lg:gap-4">
              <span className="w-14 text-[0.6rem] font-extrabold uppercase tracking-[0.16em] text-[#FFF4DE]/40">
                {tableHeaders.lot}
              </span>
              <span className="flex-1 text-[0.6rem] font-extrabold uppercase tracking-[0.16em] text-[#FFF4DE]/40">
                {tableHeaders.channel}
              </span>
              <span className="w-40 text-[0.6rem] font-extrabold uppercase tracking-[0.16em] text-[#FFF4DE]/40">
                {tableHeaders.bestFor}
              </span>
              <span className="w-24 text-right text-[0.6rem] font-extrabold uppercase tracking-[0.16em] text-[#FFF4DE]/40">
                {tableHeaders.bid}
              </span>
              <span className="w-36 text-[0.6rem] font-extrabold uppercase tracking-[0.16em] text-[#FFF4DE]/40">
                {tableHeaders.fit}
              </span>
              <span className="w-20 text-right text-[0.6rem] font-extrabold uppercase tracking-[0.16em] text-[#FFF4DE]/40">
                {tableHeaders.status}
              </span>
            </div>

            <ul className="divide-y divide-[#FFF4DE]/10">
              {channels.map((row, i) => (
                <li
                  key={row.channel}
                  className="group grid gap-3 rounded-xl px-2 py-4 transition-colors duration-300 hover:bg-[#FFF4DE]/5 motion-reduce:transition-none lg:grid-cols-[3.5rem_1fr_10rem_6rem_9rem_5rem] lg:items-center lg:gap-4"
                >
                  <span className="hidden text-[0.7rem] font-black tabular-nums tracking-wider text-[#FFF4DE]/35 lg:block">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className={cn(
                        "flex size-10 shrink-0 items-center justify-center rounded-xl text-2xl font-black shadow-sm transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105 motion-reduce:transition-none",
                        LOT_ACCENTS[i % LOT_ACCENTS.length],
                      )}
                    >
                      {row.monogram}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold tracking-tight text-[#FFF4DE]">
                        {row.channel}
                      </p>
                      <p className="truncate text-[0.7rem] font-semibold uppercase tracking-wider text-[#FF8A5C]">
                        {row.format}
                      </p>
                    </div>
                  </div>

                  <p
                    className="text-sm leading-snug text-[#FFF4DE]/65 lg:truncate"
                    title={row.bestFor}
                  >
                    {row.bestFor}
                  </p>

                  <div className="flex items-baseline gap-1.5 lg:justify-end">
                    <span
                      aria-hidden="true"
                      className="text-[0.65rem] font-bold text-[#FF8A5C] transition-colors group-hover:text-[#FFD84D] motion-reduce:transition-none"
                    >
                      ▲
                    </span>
                    <span className="text-base font-black tabular-nums tracking-tight text-[#FFF4DE] transition-colors group-hover:text-[#FF8A5C] motion-reduce:transition-none">
                      <CountUp
                        value={row.bid}
                        duration={1.2}
                        delay={i * 0.08}
                      />
                    </span>
                    <span className="text-[0.6rem] font-extrabold tracking-wider text-[#FFF4DE]/45">
                      {row.unit}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div
                      aria-hidden="true"
                      className="h-2 flex-1 overflow-hidden rounded-full bg-[#FFF4DE]/10"
                    >
                      <motion.div
                        className="h-full rounded-full bg-linear-to-r from-[#FF8A5C] to-[#FFD84D] transition-[filter] duration-300 group-hover:brightness-125 motion-reduce:transition-none"
                        initial={{ width: reduced ? `${row.fit}%` : 0 }}
                        whileInView={{ width: `${row.fit}%` }}
                        viewport={{ once: true, amount: 0.6 }}
                        transition={{
                          duration: reduced ? 0 : 0.9,
                          delay: reduced ? 0 : 0.15 + i * 0.1,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      />
                    </div>
                    <span className="w-8 shrink-0 text-right text-[0.65rem] font-extrabold tabular-nums text-[#FFF4DE]/50">
                      {row.fit}%
                    </span>
                  </div>

                  <span
                    className={cn(
                      "justify-self-start inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[0.6rem] font-extrabold uppercase tracking-wider lg:justify-self-end",
                      STATUS_STYLE[row.status] ?? STATUS_STYLE.Queued,
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className="size-1.5 rounded-full bg-current"
                    />
                    {row.status}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#FFF4DE]/15 px-2 pt-4">
              <p className="text-[0.65rem] font-extrabold uppercase tracking-[0.16em] text-[#FFF4DE]/50">
                {footnote}
              </p>
              <p className="inline-flex items-center gap-1.5 text-[0.65rem] font-extrabold uppercase tracking-[0.16em] text-[#FFD84D]">
                <PriceTag
                  aria-hidden="true"
                  className="size-3.5 text-[#FF8A5C]"
                />
                {channels.filter((c) => c.status === "Live").length} {liveLabel}{" "}
                · {channels.length} {totalLabel}
              </p>
            </div>
          </div>
        </ScrollStaggerItem>
      </ScrollStagger>
    </section>
  );
}
