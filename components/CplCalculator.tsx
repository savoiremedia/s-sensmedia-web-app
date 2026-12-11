"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Calculator, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Orbit, Sparkle, Squiggle } from "@/app/(website)/_components/Doodles";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type Props = {
  open: boolean;
  onClose: () => void;
};

const CHANNELS = [
  { label: "Meta Ads", benchmark: 180 },
  { label: "Google Ads", benchmark: 260 },
  { label: "LinkedIn Ads", benchmark: 620 },
  { label: "Influencer", benchmark: 420 },
  { label: "Email Marketing", benchmark: 90 },
  { label: "SEO / Organic", benchmark: 60 },
  { label: "YouTube Ads", benchmark: 310 },
  { label: "WhatsApp Ads", benchmark: 140 },
] as const;

type Channel = (typeof CHANNELS)[number]["label"];

function fmt(n: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n);
}

export default function CplCalculator({ open, onClose }: Props) {
  const [budget, setBudget] = useState("");
  const [leads, setLeads] = useState("");
  const [channel, setChannel] = useState<Channel | "">("");

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // close on Escape
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, onClose]);

  const results = useMemo(() => {
    const b = parseFloat(budget) || 0;
    const l = parseFloat(leads) || 0;
    if (!b || !l) return null;
    const cpl = b / l;
    const selected = CHANNELS.find((c) => c.label === channel);
    const bench = selected?.benchmark ?? null;
    const vs = bench ? ((cpl - bench) / bench) * 100 : null;
    return { cpl, budget: b, leads: l, bench, vs };
  }, [budget, leads, channel]);

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Sheet */}
          <motion.div
            key="sheet"
            role="dialog"
            aria-modal="true"
            aria-label="CPL Calculator"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 32, stiffness: 340 }}
            className="fixed inset-x-0 bottom-0 z-50 mx-auto max-w-2xl  rounded-t-3xl bg-background shadow-2xl ring-1 ring-border"
          >
            {/* ── Header ── */}
            <div className="relative rounded-t-3xl bg-[#132B3F] px-6 py-5">
              {/* subtle dot grid */}
              <div
                aria-hidden="true"
                className="hero-dots hero-dots--light absolute inset-0 opacity-20"
              />

              {/* doodles */}
              <Orbit
                aria-hidden="true"
                className="absolute -top-3 right-10 size-16 text-[#FFD84D]/20"
              />
              <Sparkle
                aria-hidden="true"
                className="absolute bottom-3 right-5  size-4  text-[#FF8A5C]/50"
              />

              <p className="uppercase text-xl font-black tracking-tight text-[#FFF4DE]">
                CPL Calculator
              </p>
            </div>
            <button
              onClick={onClose}
              aria-label="Close calculator"
              className="absolute right-1 md:-right-3 -top-4 flex size-8 cursor-pointer items-center justify-center rounded-full  bg-[#FFD84D] text-[#132B3F] transition-colors hover:bg-[#FF8A5C] hover:text-[#FFF4DE]"
            >
              <X className="size-4" />
            </button>

            {/* ── Body ── */}
            <div
              className="overflow-y-auto px-6 py-6"
              style={{ maxHeight: "65dvh" }}
            >
              {/* Inputs */}
              <div className="grid gap-4 sm:grid-cols-3">
                {/* Budget */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[0.65rem] font-extrabold tracking-[0.14em] text-muted-foreground uppercase">
                    Total Budget (₹)
                  </label>
                  <Input
                    type="number"
                    placeholder="e.g. 50,000"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    min={0}
                    className="cursor-text"
                  />
                </div>

                {/* Leads */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[0.65rem] font-extrabold tracking-[0.14em] text-muted-foreground uppercase">
                    No. of Leads
                  </label>
                  <Input
                    type="number"
                    placeholder="e.g. 200"
                    value={leads}
                    onChange={(e) => setLeads(e.target.value)}
                    min={0}
                    className="cursor-text"
                  />
                </div>

                {/* Channel */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[0.65rem] font-extrabold tracking-[0.14em] text-muted-foreground uppercase">
                    Channel{" "}
                    <span className="normal-case font-normal tracking-normal">
                      (optional)
                    </span>
                  </label>
                  <select
                    value={channel}
                    onChange={(e) => setChannel(e.target.value as Channel | "")}
                    className={cn(
                      "border-input flex h-9 w-full cursor-pointer rounded-md border bg-transparent px-3 py-1 text-sm shadow-xs outline-none transition-[color,box-shadow]",
                      "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50",
                    )}
                  >
                    <option value="">Select channel…</option>
                    {CHANNELS.map((c) => (
                      <option key={c.label} value={c.label}>
                        {c.label} — avg {fmt(c.benchmark)}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* ── Results ── */}
              {results ? (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-6"
                >
                  {/* Squiggle divider */}
                  <Squiggle
                    aria-hidden="true"
                    className="mb-4 w-28 text-[#FF8A5C]"
                  />

                  <div className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-3">
                    {/* Tile 1 — Your CPL — dark */}
                    <div className="relative overflow-hidden rounded-3xl bg-[#132B3F] px-5 py-5">
                      <Sparkle
                        aria-hidden="true"
                        className="absolute top-4 right-4 size-6 text-[#FFD84D]/30"
                      />
                      <p className="text-[0.65rem] font-extrabold tracking-[0.14em] text-[#FFF4DE]/50 uppercase">
                        Your CPL
                      </p>
                      <p className="mt-1.5 text-[1.9rem] font-black leading-none tabular-nums text-[#FFD84D]">
                        {fmt(results.cpl)}
                      </p>
                      <p className="mt-1 text-[0.7rem] text-[#FFF4DE]/40">
                        per lead acquired
                      </p>
                    </div>

                    {/* Tile 2 — Total Spend — orange */}
                    <div className="relative overflow-hidden rounded-3xl bg-[#FF8A5C] px-5 py-5">
                      <Orbit
                        aria-hidden="true"
                        className="absolute top-3 right-3 size-7 text-white/20"
                      />
                      <p className="text-[0.65rem] font-extrabold tracking-[0.14em] text-white/60 uppercase">
                        Total Spend
                      </p>
                      <p className="mt-1.5 text-[1.9rem] font-black leading-none tabular-nums text-white">
                        {fmt(results.budget)}
                      </p>
                      <p className="mt-1 text-[0.7rem] text-white/60">
                        for {results.leads.toLocaleString("en-IN")} leads
                      </p>
                    </div>

                    {/* Tile 3 — Benchmark vs / Per 100 — yellow */}
                    <div className="relative overflow-hidden rounded-3xl bg-[#FFD84D] px-5 py-5">
                      <Squiggle
                        aria-hidden="true"
                        className="absolute top-3 right-1 w-10 text-[#132B3F]/20"
                      />
                      {results.vs !== null && results.bench !== null ? (
                        <>
                          <p className="text-[0.65rem] font-extrabold tracking-[0.14em] text-[#132B3F]/60 uppercase">
                            vs {channel}
                          </p>
                          <p
                            className={cn(
                              "mt-1.5 text-[1.9rem] font-black leading-none tabular-nums",
                              results.vs <= 0
                                ? "text-emerald-700"
                                : "text-rose-600",
                            )}
                          >
                            {results.vs > 0 ? "+" : ""}
                            {results.vs.toFixed(1)}%
                          </p>
                          <p className="mt-1 text-[0.7rem] text-[#132B3F]/60">
                            Avg benchmark {fmt(results.bench)}
                          </p>
                        </>
                      ) : (
                        <>
                          <p className="text-[0.65rem] font-extrabold tracking-[0.14em] text-[#132B3F]/60 uppercase">
                            Per 100 Leads
                          </p>
                          <p className="mt-1.5 text-[1.9rem] font-black leading-none tabular-nums text-[#132B3F]">
                            {fmt(results.cpl * 100)}
                          </p>
                          <p className="mt-1 text-[0.7rem] text-[#132B3F]/60">
                            Pick a channel to benchmark
                          </p>
                        </>
                      )}
                    </div>
                  </div>
                </motion.div>
              ) : (
                <div className="mt-6 rounded-2xl border-4 border-dashed border-[#FF8A5C]  px-5 py-7 text-center">
                  <Calculator className="mx-auto mb-2 size-6 text-muted-foreground/40" />
                  <p className="text-sm text-muted-foreground">
                    Enter your budget and number of leads to calculate CPL.
                  </p>
                </div>
              )}

           
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
