import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import {
  ScrollStagger,
  ScrollStaggerItem,
} from "@/components/ScrollReveal";
import ScrollShape from "@/components/ScrollShape";
import { buttonVariants } from "@/components/ui/button";
import { STORY_PARAGRAPHS, STORY_STATS } from "@/lib/constant/story";
import { cn } from "@/lib/utils";
import { DoodleLayer, PlusGrid, Sparkle } from "../../_components/Doodles";
import CountUp from "../../_components/CountUp";

/**
 * "How we got here" + the stats break, built to pixelfrog's /about
 * moment: a cream full-bleed band where the four stats are vivid
 * sticker-style cards with giant count-up numbers, straightening on
 * hover. Fixed ink per card colour, so it is safe in any mode.
 */

const STAT_CARDS = [
  { card: "bg-primary", ink: "text-primary-foreground", rotate: "-rotate-2" },
  { card: "bg-[#FFD84D]", ink: "text-[#132B3F]", rotate: "rotate-1.5" },
  { card: "bg-[#FF8A5C]", ink: "text-white", rotate: "rotate-1" },
  { card: "bg-[#FFF0D1]", ink: "text-[#132B3F]", rotate: "-rotate-1.5" },
];

export default function ExperienceStory() {
  return (
    <section
      className="relative border-y border-border bg-[#FFF4DE] py-16 md:py-20"
      aria-label="How we got here"
    >
      <DoodleLayer>
        <PlusGrid className="absolute right-4 top-10 hidden size-14 text-[#132B3F]/10 lg:block" />
        <Sparkle
          aria-hidden="true"
          className="doodle-drift absolute bottom-24 left-[4%] hidden size-5 text-[#FF8A5C]/60 md:block"
        />
        <Sparkle
          aria-hidden="true"
          className="doodle-drift absolute top-16 left-[6%] hidden size-4 text-[#132B3F]/25 lg:block"
        />
      </DoodleLayer>

      <div className="relative grid items-start gap-12 px-6 md:px-10 lg:mx-auto lg:max-w-7xl lg:grid-cols-2 lg:gap-16">
        <ScrollStagger>
          <ScrollStaggerItem>
         
            <h2 className="mt-4 text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight text-[#132B3F]">
              How we got here
            </h2>
          </ScrollStaggerItem>
          {STORY_PARAGRAPHS.map((paragraph, index) => (
            <ScrollStaggerItem key={paragraph.slice(0, 40)}>
              <p
                className={cn(
                  "max-w-[65ch] leading-relaxed",
                  index === 0
                    ? "mt-6 text-lg font-medium text-[#132B3F]"
                    : "mt-5 text-[#132B3F]/75",
                )}
              >
                {paragraph}
              </p>
            </ScrollStaggerItem>
          ))}
          <ScrollStaggerItem>
            <div className="mt-8">
              <Link
                href="/work-with-us/meet-the-team"
                className={buttonVariants({ variant: "outline", size: "lg" })}
              >
                Meet the team <ArrowUpRight />
              </Link>
            </div>
          </ScrollStaggerItem>
        </ScrollStagger>

        <ScrollStagger gap={0.12}>
          <ul className="grid gap-5 sm:grid-cols-2 lg:mt-10">
            {STORY_STATS.map(({ value, label }, index) => {
              const style = STAT_CARDS[index % STAT_CARDS.length];

              return (
                <ScrollStaggerItem key={label}>
                  <li
                    className={cn(
                      "motion-safe:hover:rotate-0 group flex h-full flex-col justify-between gap-8 rounded-[1.75rem] p-6 shadow-lg transition-transform duration-300 ease-out md:p-7",
                      style.card,
                      style.ink,
                      style.rotate,
                    )}
                  >
                    <span className="text-5xl leading-none font-black tracking-tight md:text-6xl">
                      <CountUp value={value} delay={index * 0.1} duration={1.8} />
                    </span>
                    <span className="text-xs font-bold tracking-[0.16em] uppercase opacity-80">
                      {label}
                    </span>
                  </li>
                </ScrollStaggerItem>
              );
            })}
          </ul>
        </ScrollStagger>
      </div>
    </section>
  );
}
