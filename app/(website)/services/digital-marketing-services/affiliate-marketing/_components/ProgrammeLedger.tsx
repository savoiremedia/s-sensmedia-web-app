"use client";

import {
  DoodleLayer,
  Orbit,
  PlusGrid,
  Sparkle,
  Squiggle,
} from "@/app/(website)/_components/Doodles";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import ScrollShape from "@/components/ScrollShape";
import { PERKS, PROGRAMME } from "@/lib/constant/affiliate-marketing";
import { cn } from "@/lib/utils";

export type ProgrammeLedgerData = {
  heading: string;
  description: string;
  programmeLabel: string;
  perksLabel: string;
  programme: typeof PROGRAMME;
  perks: typeof PERKS;
};

export const DEFAULT_DATA: ProgrammeLedgerData = {
  heading: "Why partners choose us",
  description:
    "The programme on one side, the perks on the other - both built to compound your earnings.",
  programmeLabel: "The programme",
  perksLabel: "The perks",
  programme: PROGRAMME,
  perks: PERKS,
};

export default function ProgrammeLedger({
  data = DEFAULT_DATA,
}: {
  data?: ProgrammeLedgerData;
}) {
  const { heading, description, programmeLabel, perksLabel, programme, perks } =
    data;
  const GROUPS = [
    { label: programmeLabel, items: programme, accent: false },
    { label: perksLabel, items: perks, accent: true },
  ] as const;
  return (
    <section
      className="relative overflow-hidden border-t py-16 md:px-10 md:py-20"
      aria-label="Why partners choose us"
    >
      <DoodleLayer>
        <Sparkle
          aria-hidden="true"
          className="doodle-drift absolute top-12 right-[8%] hidden size-4 text-[#FF8A5C]/50 md:block"
        />
        <ScrollShape
          rotate={-40}
          drift={0.05}
          className="absolute bottom-16 left-[4%] hidden size-4 text-[#FFD84D]/70 md:block"
        >
          <Sparkle className="size-full" />
        </ScrollShape>
        <Orbit className="doodle-drift absolute top-1/2 -right-6 hidden size-24 text-[#132B3F]/8 lg:block" />
        <PlusGrid className="absolute bottom-10 left-[16%] hidden size-12 text-[#132B3F]/8 xl:block" />
      </DoodleLayer>

      <ScrollStagger className="relative">
        <ScrollStaggerItem y={20}>
          <div className="grid gap-6 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-black tracking-tight text-balance">
                {heading}
              </h2>
              <Squiggle
                aria-hidden="true"
                className="mt-4 w-40 text-[#FF8A5C]"
              />
            </div>
            <p className="max-w-[42ch] leading-relaxed text-muted-foreground md:col-span-5">
              {description}
            </p>
          </div>
        </ScrollStaggerItem>

        <div className="mt-14 grid gap-x-16 gap-y-12 lg:grid-cols-2">
          {GROUPS.map(({ label, items, accent }) => (
            <ScrollStagger key={label} gap={0.06}>
              <ScrollStaggerItem y={16}>
                <div className="flex items-center gap-3 border-b border-border pb-3">
                  <span
                    className={cn(
                      "text-[0.68rem] font-extrabold tracking-[0.18em] uppercase",
                      accent ? "text-[#FF8A5C]" : "text-foreground",
                    )}
                  >
                    {label}
                  </span>
                </div>
              </ScrollStaggerItem>

              <dl>
                {items.map(({ title, description }, index) => (
                  <ScrollStaggerItem key={title} y={20}>
                    <div className="group border-b border-border/60 py-6">
                      <div className="flex items-baseline gap-4">
                        <span className="w-7 shrink-0 text-[0.68rem] font-bold tabular-nums tracking-[0.1em] text-muted-foreground/50">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <dt className="text-[clamp(1.125rem,2vw,1.375rem)] leading-tight font-bold tracking-tight text-foreground transition-colors duration-300 group-hover:text-[#FF8A5C] motion-reduce:transition-none">
                          {title}
                        </dt>
                        <span
                          aria-hidden="true"
                          className="ml-auto h-px w-0 shrink-0 bg-[#FF8A5C] transition-all duration-500 group-hover:w-12 motion-reduce:transition-none"
                        />
                      </div>
                      <dd className="mt-2 max-w-[48ch] pl-11 leading-relaxed text-muted-foreground">
                        {description}
                      </dd>
                    </div>
                  </ScrollStaggerItem>
                ))}
              </dl>
            </ScrollStagger>
          ))}
        </div>
      </ScrollStagger>
    </section>
  );
}
