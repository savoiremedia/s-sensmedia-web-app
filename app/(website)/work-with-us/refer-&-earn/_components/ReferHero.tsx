import { ArrowDown, ArrowUpRight } from "lucide-react";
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
import SealBadge from "@/app/(website)/work-with-us/careers/_components/SealBadge";
import HeroBackdrop from "@/components/HeroBackdrop";
import Reveal from "@/components/Reveal";
import ScrollShape from "@/components/ScrollShape";
import { COMMISSION_LABEL } from "@/lib/constant/refer";

const primaryButton =
  "inline-flex items-center gap-2 rounded-full bg-[#FF8A5C] px-6 py-3.5 text-xs font-extrabold tracking-[0.16em] text-white uppercase shadow-lg transition-colors duration-300 hover:bg-[#FFF4DE] hover:text-[#132B3F] focus-visible:ring-[3px] focus-visible:ring-[#FFF4DE]/60 outline-none";

const secondaryButton =
  "inline-flex items-center gap-2 rounded-full border-2 border-dashed border-[#FFF4DE]/40 px-6 py-3.5 text-xs font-extrabold tracking-[0.16em] text-[#FFF4DE] uppercase transition-colors duration-300 hover:border-[#FFF4DE] hover:bg-[#FFF4DE]/10 focus-visible:ring-[3px] focus-visible:ring-[#FFF4DE]/60 outline-none";

export default function ReferHero() {
  return (
    <header className="relative isolate overflow-hidden rounded-3xl bg-[#132B3F] px-6 py-12 shadow-2xl md:px-10 md:py-16">
      <HeroBackdrop tone="light" />

      <SealBadge
        id="refer-commission-seal"
        words="Refer & earn •"
        textClass="fill-[#FFD84D]"
        size="size-32"
        duration={16}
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
              <Sparkle aria-hidden="true" className="size-3" />
              The cut you earned
            </p>
            <p className="inline-flex rotate-1 items-center gap-1.5 rounded-full border-2 border-dashed border-[#FFF4DE]/40 px-3.5 py-1.5 text-[0.65rem] font-extrabold tracking-[0.16em] text-[#FFF4DE]/85 uppercase">
              Paid after kickoff
            </p>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-16">
          <Reveal className="lg:col-span-7">
            <h1 className="text-[clamp(2.5rem,6.5vw,5rem)] leading-[0.98] font-black tracking-tight text-[#FFF4DE] text-balance">
              Know someone who
              <span className="block text-[#FF8A5C]">
                needs better marketing?
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-relaxed text-[#FFF4DE]/75">
              Send them to the Refer &amp; Earn best company in Ambernath.
              We&rsquo;ll do the work, they&rsquo;ll sign, and you take your cut
              the moment the project kicks off.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link href="#referral-form" className={primaryButton}>
                Send a referral
                <ArrowDown aria-hidden="true" className="size-4" />
              </Link>
              <Link href="#how-it-works" className={secondaryButton}>
                How it works
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-5 lg:pb-2">
            <p className="text-[clamp(5rem,16vw,10rem)] leading-[0.8] font-black tracking-tighter text-[#FFD84D]">
              <CountUp value={COMMISSION_LABEL} duration={7} />
            </p>
            <p className="mt-5 max-w-[30ch] text-base font-bold tracking-[0.06em] text-[#FFF4DE]/85 uppercase">
              of the first project they book with you - paid once the work kicks
              off.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.16}>
          <Squiggle aria-hidden="true" className="mt-8 w-44 text-[#FFD84D]" />
        </Reveal>
      </div>
    </header>
  );
}
