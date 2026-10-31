import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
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

export default function BrandHero() {
  return (
    <header className="relative overflow-hidden rounded-3xl bg-[#132B3F] px-6 py-12 shadow-2xl md:px-10 md:py-16">
      <div
        aria-hidden="true"
        className="hero-dots hero-dots--light absolute inset-0 opacity-40"
      />

      <DoodleLayer>
        <Halftone className="absolute top-8 right-[10%] hidden size-16 text-[#FFF4DE]/15 lg:block" />
        <Orbit className="absolute bottom-10 left-[12%] hidden size-20 text-[#FFD84D]/20 lg:block" />
        <PlusGrid className="absolute top-1/2 right-[30%] hidden size-12 text-[#FFF4DE]/10 xl:block" />
        <ScrollShape
          rotate={40}
          drift={0.07}
          className="absolute top-1/2 left-[3.5%] hidden size-6 text-[#FF8A5C]/80 md:block"
        >
          <Sparkle className="size-full" />
        </ScrollShape>
        <Sparkle
          aria-hidden="true"
          className="doodle-drift absolute bottom-14 left-[46%] hidden size-3.5 text-[#FFD84D]/35 lg:block"
          style={{ animationDelay: "2.2s" }}
        />
      </DoodleLayer>

      <Reveal delay={0.02}>
        <div className="relative mt-2 flex flex-wrap items-center gap-2.5">
          <span className="inline-flex -rotate-2 items-center gap-2 rounded-full bg-[#FF8A5C] px-4 py-2 text-[0.65rem] font-extrabold tracking-[0.18em] text-white uppercase shadow-md">
            <Sparkle aria-hidden="true" className="size-3" />
            Brand strategy &amp; identity
          </span>
        </div>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="relative mt-8 grid gap-8 md:grid-cols-[1.35fr_1fr] md:items-end md:gap-12">
          <h1 className="text-[clamp(2.1rem,5vw,4rem)] leading-[1.04] font-black tracking-tight text-[#FFF4DE] text-balance">
            Brand management that makes you the obvious{" "}
            <span className="inline-block">
              choice.
              <Sparkle
                aria-hidden="true"
                className="mt-[-0.18em] ml-[0.12em] inline-block size-[0.6em] animate-spin -rotate-12 text-[#FFD84D] motion-reduce:animate-none"
              />
            </span>
          </h1>
          <div>
            <p className="max-w-xl text-lg leading-relaxed text-[#FFF4DE]/75">
              A brand is more than a tagline and a logo - it&apos;s the reason
              people come back. We build, manage and grow brands end to end:
              positioning, identity, content and the campaigns that carry them.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/contact-us"
                className={"inline-flex items-center gap-2 rounded-full bg-[#FF8A5C] px-4 py-2 text-xs font-extrabold tracking-[0.16em] text-white uppercase shadow-lg transition-colors duration-300 hover:bg-[#FFF4DE] hover:text-[#132B3F] focus-visible:ring-[3px] focus-visible:ring-[#FFF4DE]/60 outline-none"}>
                Get a free quote
                <ArrowRight />
              </Link>
              <Link
                href="/portfolio"
                className={"inline-flex items-center gap-2 rounded-full border-2 border-dashed border-[#FFF4DE]/40 px-4 py-2 text-xs font-extrabold tracking-[0.16em] text-[#FFF4DE] uppercase transition-colors duration-300 hover:border-[#FFF4DE] hover:bg-[#FFF4DE]/10 focus-visible:ring-[3px] focus-visible:ring-[#FFF4DE]/60 outline-none"}
              >
                See our case studies
                <ArrowUpRight />
              </Link>
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal delay={0.14}>
        <Squiggle
          aria-hidden="true"
          className="relative mt-7 w-44 text-[#FFD84D]"
        />
      </Reveal>
    </header>
  );
}
