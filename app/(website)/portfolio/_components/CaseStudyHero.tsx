import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import ScrollShape from "@/components/ScrollShape";
import { cn } from "@/lib/utils";
import {
  DoodleLayer,
  Halftone,
  Orbit,
  PlusGrid,
  Sparkle,
  Squiggle,
} from "@/app/(website)/_components/Doodles";
import CaseStudySeal from "./CaseStudySeal";

type CaseStudyHeroProps = {
  client: string;
  title: string;
  excerpt: string;
  year: string;
  serviceName?: string;
  serviceHref: string;
  fileNumber: number;
};

export default function CaseStudyHero({
  client,
  title,
  excerpt,
  year,
  serviceName,
  serviceHref,
  fileNumber,
}: CaseStudyHeroProps) {
  return (
    <header className="relative overflow-hidden rounded-3xl bg-[#132B3F] px-6 py-12 shadow-2xl md:px-10 md:py-16">
      <div
        aria-hidden="true"
        className="hero-dots hero-dots--light absolute inset-0 opacity-40"
      />

      <CaseStudySeal
        id="seal-case-file"
        words={`Case File ${String(fileNumber).padStart(2, "0")} • Verified • `}
        textClass="fill-[#FFF4DE]"
        size="size-36"
        className="-top-10 -left-10 hidden lg:block"
        duration={22}
      />
      <CaseStudySeal
        id="seal-measured"
        words="Measured Impact • S-Sense • "
        textClass="fill-[#FFD84D]"
        size="size-44"
        className="-bottom-10 -right-10 hidden lg:block"
        duration={26}
        reverse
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

      {/* Meta stickers */}
      <Reveal delay={0.02}>
        <div className="relative mt-2 flex flex-wrap items-center gap-2.5">
          <span className="inline-flex -rotate-2 items-center gap-2 rounded-full bg-[#FF8A5C] px-4 py-2 text-[0.65rem] font-extrabold tracking-[0.18em] text-white uppercase shadow-md">
            <Sparkle aria-hidden="true" className="size-3" />
            {client}
          </span>
          <span className="inline-flex rotate-1 items-center rounded-full border-2 border-dashed border-[#FFF4DE]/50 px-4 py-2 text-[0.65rem] font-extrabold tracking-[0.18em] text-[#FFF4DE] uppercase">
            {year}
          </span>
          {serviceName ? (
            <Link
              href={serviceHref}
              className="group inline-flex -rotate-1 items-center gap-1.5 rounded-full bg-[#FFD84D] px-4 py-2 text-[0.65rem] font-extrabold tracking-[0.18em] text-[#132B3F] uppercase shadow-md transition-transform duration-300 hover:rotate-0"
            >
              {serviceName}
              <ArrowUpRight
                aria-hidden="true"
                className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          ) : null}
        </div>
      </Reveal>

      {/* Title */}
      <Reveal delay={0.1}>
        <div className="relative mt-8 grid gap-8 md:grid-cols-[1.35fr_1fr] md:items-end md:gap-12">
          <h1 className="text-[clamp(2.1rem,5vw,4rem)] leading-[1.04] font-black tracking-tight text-[#FFF4DE] text-balance">
            <span aria-hidden="true">{title.split(" ").slice(0, -1).join(" ")} </span>
            <span aria-hidden="true" className="inline-block">
              {title.split(" ").slice(-1)[0]}
              <Sparkle
                aria-hidden="true"
                className="ml-[0.12em] inline-block size-[0.6em] animate-spin -mt-[0.18em] -rotate-12 text-[#FFD84D] motion-reduce:[animation-play-state:paused]"
              />
            </span>
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-[#FFF4DE]/75">
            {excerpt}
          </p>
        </div>
      </Reveal>

      <Reveal delay={0.14}>
        <Squiggle aria-hidden="true" className="mt-7 w-44 text-[#FFD84D]" />
      </Reveal>
    </header>
  );
}
