import { ArrowDown, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import {
  ScrollStagger,
  ScrollStaggerItem,
} from "@/components/ScrollReveal";
import ScrollShape from "@/components/ScrollShape";
import { buttonVariants } from "@/components/ui/button";
import { CAREER_STATS } from "@/lib/constant/careers";
import { cn } from "@/lib/utils";
import CountUp from "@/app/(website)/_components/CountUp";
import { DoodleLayer, PlusGrid, Sparkle } from "@/app/(website)/_components/Doodles";

const STAT_CARDS = [
  { card: "bg-primary", ink: "text-primary-foreground", rotate: "-rotate-2" },
  { card: "bg-[#FFD84D]", ink: "text-[#132B3F]", rotate: "rotate-2" },
  { card: "bg-[#FF8A5C]", ink: "text-white", rotate: "rotate-1" },
  { card: "bg-[#132B3F]", ink: "text-[#FFF4DE]", rotate: "-rotate-1" },
];

export default function CareersHero() {
  return (
    <section className="relative isolate overflow-hidden rounded-2xl bg-[#FFF4DE] px-6 pt-16 pb-14 md:px-10 md:pt-24">
      <div
        aria-hidden="true"
        className="hero-dots hero-dots--primary hero-dots--fade absolute inset-0"
      />

      <DoodleLayer>
        <PlusGrid className="absolute top-14 right-[8%] hidden size-14 text-[#132B3F]/10 lg:block" />
        <ScrollShape
          rotate={38}
          drift={0.06}
          className="absolute top-24 left-[4%] hidden size-5 text-[#FF8A5C]/70 md:block"
        >
          <Sparkle className="doodle-drift size-full" />
        </ScrollShape>
        <ScrollShape
          rotate={-30}
          drift={-0.05}
          className="absolute right-[12%] bottom-24 hidden size-4 text-[#FFD84D] md:block"
        >
          <Sparkle className="doodle-drift size-full" />
        </ScrollShape>
      </DoodleLayer>

      <ScrollStagger className="relative mx-auto flex max-w-3xl flex-col items-center text-center">
        <ScrollStaggerItem>
          <p className="inline-flex -rotate-2 items-center gap-2 rounded-full bg-[#FF8A5C] px-4 py-2 text-[0.65rem] font-extrabold tracking-[0.2em] text-white uppercase shadow-md">
            <span className="size-1.5 rounded-full bg-white" />
            Join our team
          </p>
        </ScrollStaggerItem>

        <ScrollStaggerItem>
          <h1
            aria-label="Do work that gets noticed."
            className="mt-6 text-[clamp(2.25rem,6vw,4.5rem)] leading-[1.04] font-black tracking-tight text-[#132B3F]"
          >
            <span aria-hidden="true">D</span>
            <Sparkle
              aria-hidden="true"
              className="inline-block size-[1em] animate-spin -mx-1 -mt-2 -rotate-12 text-[#FF8A5C] motion-reduce:[animation-play-state:paused]"
            />
            <span aria-hidden="true"> work that </span>
            <span className="text-[#132B3F]/40">gets noticed.</span>
          </h1>
        </ScrollStaggerItem>

        <ScrollStaggerItem>
          <p className="mt-5 max-w-xl leading-relaxed text-[#132B3F]/75">
            Join a young, fast-moving creative studio in Mumbai where ideas travel
            fst, ownership comes early, and your work ships to real audiences -
            not into a drawer.
          </p>
        </ScrollStaggerItem>

        <ScrollStaggerItem>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="#open-positions"
              className={buttonVariants({ variant: "default", size: "lg" })}
            >
              View open positions
              <ArrowDown aria-hidden="true" />
            </Link>
            <Link
              href="/work-with-us/meet-the-team"
              className={buttonVariants({ variant: "outline", size: "lg" })}
            >
              Meet the team
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </ScrollStaggerItem>
      </ScrollStagger>

      <ScrollStagger
        className="relative mx-auto mt-16 grid max-w-5xl grid-cols-2 gap-5 sm:grid-cols-4"
        gap={0.12}
      >
        {CAREER_STATS.map((stat, index) => {
          const style = STAT_CARDS[index % STAT_CARDS.length];

          return (
            <ScrollStaggerItem key={stat.label}>
              <div
                className={cn(
                  "motion-safe:hover:rotate-0 flex h-full flex-col items-center gap-2 rounded-[1.75rem] px-4 py-7 text-center shadow-lg transition-transform duration-300 ease-out motion-reduce:transition-none",
                  style.card,
                  style.ink,
                  style.rotate,
                )}
              >
                <span className="text-4xl leading-none font-black tracking-tight md:text-5xl">
                  <CountUp value={stat.value} delay={index * 0.1} duration={1.8} />
                </span>
                <span className="text-[0.65rem] font-bold tracking-[0.16em] uppercase opacity-80">
                  {stat.label}
                </span>
              </div>
            </ScrollStaggerItem>
          );
        })}
      </ScrollStagger>
    </section>
  );
}
