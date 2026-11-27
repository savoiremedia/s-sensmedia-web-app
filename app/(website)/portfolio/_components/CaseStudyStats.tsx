"use client";

import CountUp from "@/app/(website)/_components/CountUp";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import { cn } from "@/lib/utils";

const STAT_CARDS = [
  "bg-primary text-primary-foreground",
  "bg-[#FFD84D] text-[#132B3F]",
  "bg-[#FF8A5C] text-white",
  "bg-[#FFF4DE] text-[#132B3F]",
] as const;

const ROTATES = ["-rotate-2", "rotate-2", "rotate-1", "-rotate-1"] as const;

type CaseStudyStatsProps = {
  stats: { value: string; label: string }[];
};

export default function CaseStudyStats({ stats }: CaseStudyStatsProps) {
  if (stats.length === 0) return null;

  return (
    <section aria-label="Results" className="relative mt-12 md:mt-16">
      <ScrollStagger className="grid max-w-3xl gap-5 sm:grid-cols-2">
        {stats.map((stat, index) => (
          <ScrollStaggerItem key={stat.label}>
            <div
              className={cn(
                "motion-safe:hover:rotate-0 group flex h-full flex-col justify-between gap-6 rounded-[1.75rem] p-6 shadow-lg transition-transform duration-300 ease-out md:p-7",
                STAT_CARDS[index % STAT_CARDS.length],
                ROTATES[index % ROTATES.length],
              )}
            >
              <span className="text-4xl leading-none font-black tracking-tight md:text-5xl">
                <CountUp
                  value={stat.value}
                  delay={index * 0.1}
                  duration={1.8}
                />
              </span>
              <span className="text-xs font-bold tracking-[0.16em] uppercase opacity-80">
                {stat.label}
              </span>
            </div>
          </ScrollStaggerItem>
        ))}
      </ScrollStagger>
    </section>
  );
}
