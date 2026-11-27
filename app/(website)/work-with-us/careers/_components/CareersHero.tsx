import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import Link from "next/link";
import CountUp from "@/app/(website)/_components/CountUp";
import {
  DoodleLayer,
  Halftone,
  Orbit,
  PlusGrid,
  Sparkle,
  Squiggle,
} from "@/app/(website)/_components/Doodles";
import Reveal from "@/components/Reveal";
import ScrollShape from "@/components/ScrollShape";
import { CAREER_STATS, OPEN_POSITIONS } from "@/lib/constant/careers";
import SealBadge from "./SealBadge";

const primaryButton =
  "inline-flex items-center gap-2 rounded-full bg-[#FF8A5C] px-6 py-3.5 text-xs font-extrabold tracking-[0.16em] text-white uppercase shadow-lg transition-colors duration-300 hover:bg-[#FFF4DE] hover:text-[#132B3F] focus-visible:ring-[3px] focus-visible:ring-[#FFF4DE]/60 outline-none";

const secondaryButton =
  "inline-flex items-center gap-2 rounded-full border-2 border-dashed border-[#FFF4DE]/40 px-6 py-3.5 text-xs font-extrabold tracking-[0.16em] text-[#FFF4DE] uppercase transition-colors duration-300 hover:border-[#FFF4DE] hover:bg-[#FFF4DE]/10 focus-visible:ring-[3px] focus-visible:ring-[#FFF4DE]/60 outline-none";

export default function CareersHero() {
  return (
    <header className="relative isolate overflow-hidden rounded-3xl bg-[#132B3F] px-6 py-12 shadow-2xl md:px-10 md:py-16">
      <div
        aria-hidden="true"
        className="hero-dots hero-dots--light absolute inset-0 opacity-40"
      />

      <SealBadge
        id="careers-hiring-seal"
        words="We're hiring •"
        textClass="fill-[#FFD84D]"
        size="size-32"
        duration={18}
        className="-top-10 -right-8 hidden md:block lg:size-40"
      >
        <Sparkle className="doodle-drift size-6 text-[#FF8A5C]" />
      </SealBadge>

      <DoodleLayer>
        <Halftone className="absolute top-10 right-[22%] hidden size-14 text-[#FFF4DE]/15 lg:block" />
        <Orbit className="absolute right-[8%] bottom-16 hidden size-16 text-[#FFD84D]/20 lg:block" />
        <PlusGrid className="absolute top-1/2 left-[3%] hidden size-12 text-[#FFF4DE]/10 xl:block" />
        <ScrollShape
          rotate={38}
          drift={0.06}
          className="absolute bottom-28 left-[4%] hidden size-5 text-[#FF8A5C]/80 md:block"
        >
          <Sparkle className="doodle-drift size-full" />
        </ScrollShape>
        <Sparkle
          aria-hidden="true"
          className="doodle-drift absolute bottom-24 left-[46%] hidden size-3 text-[#FFD84D]/40 lg:block"
          style={{ animationDelay: "2.4s" }}
        />
      </DoodleLayer>

      <div className="relative mx-auto max-w-7xl">
        <Reveal y={20}>
          <div className="flex flex-wrap items-center gap-3">
            <p className="inline-flex -rotate-2 items-center gap-2 rounded-full bg-[#FF8A5C] px-4 py-2 text-[0.65rem] font-extrabold tracking-[0.2em] text-white uppercase shadow-md">
              <span className="size-1.5 rounded-full bg-white" />
              Join our team
            </p>
            <p className="inline-flex rotate-1 items-center gap-1.5 rounded-full border-2 border-dashed border-[#FFF4DE]/40 px-3.5 py-1.5 text-[0.65rem] font-extrabold tracking-[0.16em] text-[#FFF4DE]/85 uppercase">
              <MapPin aria-hidden="true" className="size-3" />
              Ambernath, Mumbai
            </p>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-16">
          <Reveal className="lg:col-span-7">
            <h1 className="text-[clamp(2.5rem,6.5vw,5rem)] leading-[0.98] font-black tracking-tight text-[#FFF4DE] text-balance">
              Do work that
              <span className="block text-[#FF8A5C]">
                gets noticed
                <Sparkle
                  aria-hidden="true"
                  className="ml-[0.1em] inline-block size-[0.5em] animate-spin -mt-[0.22em] -rotate-12 text-[#FFD84D] motion-reduce:[animation-play-state:paused]"
                />
                .
              </span>
            </h1>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link href="#open-positions" className={primaryButton}>
                View open positions
                <ArrowDown aria-hidden="true" className="size-4" />
              </Link>
              <Link
                href="/work-with-us/meet-the-team"
                className={secondaryButton}
              >
                Meet the team
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-5 lg:pb-2">
            <p className="max-w-md text-lg leading-relaxed text-[#FFF4DE]/75">
              Join a young, fast-moving creative studio in Mumbai where ideas
              travel fast, ownership comes early, and your work ships to real
              audiences &mdash; not into a drawer.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.16}>
          <Squiggle aria-hidden="true" className="mt-8 w-44 text-[#FFD84D]" />
        </Reveal>
      </div>

      <Reveal
        delay={0.2}
        className="relative mx-auto mt-12 max-w-7xl border-y-2 border-dashed border-[#FFF4DE]/20 md:mt-16"
      >
        <dl className="grid grid-cols-2 sm:grid-cols-4">
          {CAREER_STATS.map((stat, index) => (
            <div
              key={stat.label}
              className="flex flex-col items-center gap-1.5 border-[#FFF4DE]/10 px-3 py-6 text-center transition-colors duration-300 hover:bg-[#FFF4DE]/5 sm:py-7 sm:[&:not(:last-child)]:border-r"
            >
              <dd
                className={[
                  "text-4xl leading-none font-black tracking-tight tabular-nums md:text-5xl",
                  index === 1 || index === 3
                    ? "text-[#FF8A5C]"
                    : "text-[#FFF4DE]",
                ].join(" ")}
              >
                <CountUp
                  value={stat.value}
                  delay={index * 0.1}
                  duration={1.8}
                />
              </dd>
              <dt className="text-[0.65rem] font-bold tracking-[0.16em] text-[#FFF4DE]/55 uppercase">
                {stat.label}
              </dt>
            </div>
          ))}
        </dl>
      </Reveal>
    </header>
  );
}
