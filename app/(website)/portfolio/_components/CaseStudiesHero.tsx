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
import { cn } from "@/lib/utils";

function CircleTextBadge({
  id,
  words,
  textClass,
  size,
  className,
  duration = 18,
  reverse = false,
}: {
  id: string;
  words: string;
  textClass: string;
  size: string;
  className: string;
  duration?: number;
  reverse?: boolean;
}) {
  const loops = `${words} ${words} ${words} ${words}`;

  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute", size, className)}
    >
      <svg
        viewBox="0 0 120 120"
        className="size-full animate-spin motion-reduce:paused"
        style={{
          animationDuration: `${duration}s`,
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        <defs>
          <path
            id={id}
            fill="none"
            d="M 60 60 m -34 0 a 34 34 0 1 1 68 0 a 34 34 0 1 1 -68 0"
          />
        </defs>
        <text
          className={cn("uppercase", textClass)}
          fontSize="10"
          fontWeight="800"
          letterSpacing="1.8"
        >
          <textPath href={`#${id}`}>{loops}</textPath>
        </text>
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <Sparkle className="doodle-drift size-6 text-[#FF8A5C]" />
      </div>
    </div>
  );
}

export default function CaseStudiesHero({ total = 14 }: { total?: number }) {
  return (
    <header className="relative overflow-hidden rounded-3xl bg-[#132B3F] px-6 py-14 shadow-2xl md:px-10 md:py-20">
      <div
        aria-hidden="true"
        className="hero-dots hero-dots--light absolute inset-0 opacity-40"
      />

      <CircleTextBadge
        id="circle-proven-impact"
        words="Proven Impact • Client Growth • "
        textClass="fill-[#FFF4DE]"
        size="size-44"
        className="-top-14 -left-16 hidden lg:block"
        duration={20}
      />
      <CircleTextBadge
        id="circle-real-metrics"
        words="Verified Data • S-Sense Archive • "
        textClass="fill-[#FFD84D]"
        size="size-44"
        className="-top-14 -right-16 hidden lg:block"
        duration={24}
        reverse
      />

      <DoodleLayer>
        <Halftone className="absolute top-8 right-[8%] hidden size-16 text-[#FFF4DE]/15 lg:block" />
        <Orbit className="absolute bottom-8 right-[14%] hidden size-20 text-[#FFD84D]/20 lg:block" />
        <PlusGrid className="absolute top-1/2 right-[28%] hidden size-12 text-[#FFF4DE]/10 xl:block" />
        <ScrollShape
          rotate={40}
          drift={0.07}
          className="absolute top-1/2 left-[3.5%] hidden size-6 text-[#FF8A5C]/80 md:block"
        >
          <Sparkle className="size-full" />
        </ScrollShape>
        <Sparkle
          aria-hidden="true"
          className="doodle-drift absolute bottom-16 left-[44%] hidden size-3.5 text-[#FFD84D]/35 lg:block"
          style={{ animationDelay: "2.2s" }}
        />
      </DoodleLayer>

      <div className="relative mx-auto flex flex-wrap items-start gap-x-4 gap-y-3 pb-6 md:hidden">
        <p className="inline-flex -rotate-2 items-center rounded-full border-2 border-dashed border-[#FFD84D] px-3.5 py-1.5 text-[0.65rem] font-extrabold tracking-[0.16em] text-[#FFD84D] uppercase">
          Case Study Dossiers
        </p>
        <p className="inline-flex rotate-1 rounded-full bg-[#FF8A5C] px-3.5 py-1.5 text-[0.65rem] font-extrabold tracking-[0.16em] text-white uppercase shadow-md">
          {total} In-depth Studies
        </p>
      </div>

      <Reveal y={20}>
        <div className="relative">
          <span className="hidden md:inline-flex -rotate-2 items-center gap-2 rounded-full bg-[#FF8A5C] px-4 py-2 text-[0.65rem] font-extrabold tracking-[0.2em] text-white uppercase shadow-md">
            <Sparkle aria-hidden="true" className="size-3" />
            The S-Sense Case Dossiers
          </span>

          <div className="mt-6 grid gap-8 md:grid-cols-[1.25fr_1fr] md:items-end md:gap-12">
            <h1 className="text-[clamp(2.4rem,5.5vw,4.5rem)] leading-[1.04] font-black tracking-tight text-[#FFF4DE]">
              What we changed, and what moved.
            </h1>

            <p className="max-w-xl leading-relaxed text-[#FFF4DE]/75">
              Looking for a digital marketing company near me in Ambernath,
              Mumbai? This is the written record — what each client walked in
              with, what we tore down and rebuilt, and the verified numbers that
              followed. {total} deep dives across search, social, brand and
              engineering.
            </p>
          </div>

          <Squiggle aria-hidden="true" className="mt-6 w-44 text-[#FFD84D]" />
        </div>
      </Reveal>

      <Reveal delay={0.08}>
        <div className="relative mt-10 flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center rounded-full bg-primary px-4 py-2 text-[0.65rem] font-extrabold tracking-[0.18em] text-primary-foreground uppercase shadow-md">
            {total} Case Studies
          </span>
          <span className="inline-flex rotate-1 items-center rounded-full border-2 border-dashed border-[#FFF4DE]/45 px-4 py-2 text-[0.65rem] font-extrabold tracking-[0.18em] text-[#FFF4DE] uppercase">
            12 Service Lines
          </span>
          <span className="inline-flex -rotate-1 items-center rounded-full bg-[#FFD84D] px-4 py-2 text-[0.65rem] font-extrabold tracking-[0.18em] text-[#132B3F] uppercase shadow-md">
            Average 3.4× ROAS
          </span>
          <span className="inline-flex rotate-2 items-center rounded-full bg-white/10 px-4 py-2 text-[0.65rem] font-extrabold tracking-[0.18em] text-[#FFF4DE] uppercase backdrop-blur-xs">
            100% Verified Data
          </span>
        </div>
      </Reveal>
    </header>
  );
}
