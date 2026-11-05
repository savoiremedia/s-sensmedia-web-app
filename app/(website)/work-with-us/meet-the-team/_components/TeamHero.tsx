import { ArrowRight } from "lucide-react";
import Link from "next/link";
import HeroBackdrop from "@/components/HeroBackdrop";
import Reveal from "@/components/Reveal";
import ScrollShape from "@/components/ScrollShape";
import {
  DoodleLayer,
  Halftone,
  Orbit,
  PlusGrid,
  Sparkle,
  Squiggle,
} from "@/app/(website)/_components/Doodles";
import SealBadge from "@/app/(website)/work-with-us/careers/_components/SealBadge";

const primaryButton =
  "inline-flex items-center gap-2 rounded-full bg-[#FF8A5C] px-6 py-3.5 text-xs font-extrabold tracking-[0.16em] text-white uppercase shadow-lg transition-colors duration-300 hover:bg-[#FFF4DE] hover:text-[#132B3F] focus-visible:ring-[3px] focus-visible:ring-[#FFF4DE]/60 outline-none";

export default function TeamHero() {
  return (
    <header className="relative isolate overflow-hidden rounded-3xl bg-[#132B3F] px-6 py-12 shadow-2xl md:px-10 md:py-16">
      <HeroBackdrop tone="light" />

      <SealBadge
        id="meet-team-people-seal"
        words="Meet the people •"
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
      </DoodleLayer>

      <div className="relative mx-auto max-w-7xl">
        <Reveal y={20}>
          <div className="flex flex-wrap items-center gap-3">
            <p className="inline-flex -rotate-1 items-center rounded-full border-2 border-dashed border-[#FFF4DE]/40 bg-[#FFD84D] px-4 py-2 text-[0.65rem] font-extrabold tracking-[0.2em] text-[#132B3F] uppercase shadow-md">
              The studio
            </p>
            <p className="inline-flex rotate-1 items-center gap-1.5 rounded-full border-2 border-dashed border-[#FFF4DE]/40 px-3.5 py-1.5 text-[0.65rem] font-extrabold tracking-[0.16em] text-[#FFF4DE]/85 uppercase">
              <Sparkle aria-hidden="true" className="size-3" />
              Ambernath, Mumbai
            </p>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-16">
          <Reveal className="lg:col-span-7">
            <h1 className="text-[clamp(2.5rem,6.5vw,5rem)] leading-[0.98] font-black tracking-tight text-[#FFF4DE] text-balance">
              The people
              <span className="block text-[#FF8A5C]">behind the work.</span>
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-relaxed text-[#FFF4DE]/75">
              We&rsquo;re a small, fast-moving team of designers, marketers and
              builders in Mumbai. Here&rsquo;s who you&rsquo;d be working with.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link href="/work-with-us/careers" className={primaryButton}>
                See open roles
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-5 lg:pt-2">
            <div className="flex flex-col items-start gap-2 rounded-2xl border-2 border-dashed border-[#FFF4DE]/40 bg-[#FFF4DE]/5 px-6 py-5 sm:px-8">
              <p className="text-[0.65rem] font-extrabold tracking-[0.2em] text-[#FFD84D] uppercase">
                The full roster
              </p>
              <p className="text-2xl font-black tracking-tight text-[#FFF4DE]">
                Five core team members
                <span className="block text-base font-bold text-[#FFF4DE]/60">
                  and counting - each one a specialist, not a freelancer.
                </span>
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.16}>
          <Squiggle aria-hidden="true" className="mt-8 w-44 text-[#FFD84D]" />
        </Reveal>
      </div>
    </header>
  );
}
