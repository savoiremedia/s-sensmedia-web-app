"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, Target, TrendingUp, Users, Zap } from "lucide-react";
import { useRef } from "react";
import {
  DoodleLayer,
  Orbit,
  PlusGrid,
  SketchArrow,
  Sparkle,
  Squiggle,
} from "@/app/(website)/_components/Doodles";
import CaseStudySeal from "@/app/(website)/portfolio/_components/CaseStudySeal";
import ParallaxImage from "@/components/ParallaxImage";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import ScrollShape from "@/components/ScrollShape";
import {
  CONSULTANT_PORTRAIT,
  CONSULTATION_CALENDLY_URL,
  WHY_CHOOSE,
} from "@/lib/constant/consultant";

/**
 * Supporting detail for each reason in WHY_CHOOSE — the metric that
 * qualifies it, the capabilities underneath, and the mark that leads the row.
 */
const REASON_DETAILS = [
  {
    icon: Target,
    metric: "Full-funnel architecture",
    capabilities: ["Media mix planning", "Channel allocation", "Budget split"],
  },
  {
    icon: TrendingUp,
    metric: "+340% average ROAS lift",
    capabilities: [
      "Attribution modelling",
      "Audience research",
      "CAC & LTV tracking",
    ],
  },
  {
    icon: Zap,
    metric: "Scroll-stopping creative",
    capabilities: ["Hook formats", "Brand consistency", "Conversion assets"],
  },
  {
    icon: Users,
    metric: "One dedicated growth pod",
    capabilities: [
      "Weekly sprints",
      "Direct team channel",
      "Shared dashboards",
    ],
  },
] as const;

const RIBBON_WORDS = [
  "Custom growth strategy",
  "Omnichannel media expertise",
  "Weekly performance tracking",
  "Dedicated growth pods",
  "Creative that converts",
];

export default function WhyChooseChecklist() {
  const frameRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ["start end", "end start"],
  });

  // The portrait settles from a slight tilt as it arrives — opposite motion
  // to the seal, which spins the other way.
  const settleRotate = useTransform(
    scrollYProgress,
    [0, 0.5],
    reduced ? [0, 0] : [-2.5, 0],
  );

  const ribbon = (
    <>
      {RIBBON_WORDS.map((word) => (
        <span key={word} className="flex items-center gap-6 pr-6">
          <span>{word}</span>
          <span className="text-[0.5em] opacity-50">/</span>
        </span>
      ))}
    </>
  );

  return (
    <section
      className="relative overflow-hidden border-t py-20 md:px-10 md:py-28"
      aria-label="Why choose S-Sense Media"
    >
      <DoodleLayer>
        <ScrollShape
          rotate={45}
          drift={0.06}
          className="absolute top-12 right-[8%] hidden size-5 text-[#FF8A5C]/60 lg:block"
        >
          <Sparkle className="size-full" />
        </ScrollShape>
        <ScrollShape
          rotate={-30}
          drift={-0.05}
          className="absolute top-1/2 left-[3%] hidden size-4 text-[#FFD84D]/70 md:block"
        >
          <Sparkle className="size-full" />
        </ScrollShape>
        <Orbit className="doodle-drift absolute -bottom-6 left-[4%] hidden size-24 text-[#132B3F]/10 lg:block" />
        <PlusGrid className="absolute top-20 left-[18%] hidden size-12 text-[#132B3F]/8 xl:block" />
      </DoodleLayer>

      <div className="relative">
        {/* Section header */}
        <ScrollStagger className="max-w-4xl">
          <ScrollStaggerItem y={18}>
            <span className="inline-flex -rotate-2 items-center gap-2 rounded-full bg-[#132B3F] px-4 py-2 text-xs font-black tracking-[0.18em] text-[#FFF9F0] uppercase shadow-md">
              <Sparkle aria-hidden="true" className="size-3 text-[#FFD84D]" />
              The S-Sense advantage
            </span>
          </ScrollStaggerItem>

          <ScrollStaggerItem y={22}>
            <h2 className="mt-6 text-[clamp(2.1rem,5vw,3.75rem)] leading-[1.06] font-black tracking-tight text-balance text-foreground">
              Four reasons clients stay with us.
            </h2>
            <Squiggle aria-hidden="true" className="mt-4 w-44 text-[#FF8A5C]" />
          </ScrollStaggerItem>

          <ScrollStaggerItem y={26}>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
              Most agencies hand you a 60-page PDF and disappear. We operate as
              an embedded growth engine — combining deep media algorithm intel,
              thumb-stopping creative, and relentless execution from day one.
            </p>
          </ScrollStaggerItem>
        </ScrollStagger>

        {/* Two-column: portrait rail + reason ledger */}
        <div className="mt-16 grid items-start gap-12 lg:grid-cols-12 lg:gap-x-14">
          {/* Left — the studio */}
          <div className="lg:sticky lg:top-20 lg:col-span-5">
            <ScrollStagger>
              <ScrollStaggerItem y={24}>
                <div className="group relative overflow-hidden rounded-[2.5rem] bg-[#132B3F] p-6 text-[#FFF4DE] shadow-2xl ring-1 ring-white/10 md:p-8">
                  <div
                    aria-hidden="true"
                    className="hero-dots hero-dots--light absolute inset-0 opacity-20"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full bg-[#FF8A5C]/20 blur-3xl"
                  />

                  <div className="relative z-10 flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 text-[0.65rem] font-extrabold tracking-[0.18em] text-[#FFF4DE]/60 uppercase">
                      <span
                        aria-hidden="true"
                        className="size-1.5 rounded-full bg-[#FFD84D]"
                      />
                      Mumbai studio
                    </span>
                    <span className="inline-flex -rotate-1 items-center gap-1.5 rounded-full bg-[#FF8A5C] px-3 py-1 text-[0.65rem] font-extrabold tracking-wider text-white uppercase shadow-sm">
                      <Sparkle className="size-2.5" />
                      Direct access
                    </span>
                  </div>

                  <dl className="relative z-10 mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-white/10 pt-5">
                    <div>
                      <dd className="text-2xl font-black tabular-nums tracking-tight text-[#FFF4DE]">
                        98.4%
                      </dd>
                      <dt className="mt-0.5 text-[0.62rem] font-bold tracking-[0.14em] text-[#FFF4DE]/55 uppercase">
                        Client retention
                      </dt>
                    </div>
                    <div>
                      <dd className="text-2xl font-black tabular-nums tracking-tight text-[#FFF4DE]">
                        4.9/5
                      </dd>
                      <dt className="mt-0.5 text-[0.62rem] font-bold tracking-[0.14em] text-[#FFF4DE]/55 uppercase">
                        Client rating
                      </dt>
                    </div>
                  </dl>

                  <div className="relative mt-6">
                    <motion.div
                      ref={frameRef}
                      style={{ rotate: settleRotate }}
                      className="relative aspect-[4/4.5] overflow-hidden rounded-3xl border-2 border-white/15 bg-[#0e2130] shadow-2xl"
                    >
                      <ParallaxImage
                        src={CONSULTANT_PORTRAIT.src}
                        alt={CONSULTANT_PORTRAIT.alt}
                        className="size-full"
                        sizes="(max-width: 1024px) 92vw, 40vw"
                        amount={8}
                        imageClassName="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#132B3F]/70 via-transparent to-black/20"
                      />
                    </motion.div>

                    <CaseStudySeal
                      id="why-choose-seal"
                      words="• S-SENSE MEDIA • GROWTH STRATEGY • DIGITAL AGENCY"
                      textClass="fill-[#FFF4DE]"
                      size="size-28 md:size-32"
                      className="absolute -top-5 -right-5 z-20 drop-shadow-lg"
                      duration={24}
                    />

                    {/* One sticker, not a cluster */}
                    <div className="absolute -bottom-5 -left-3 z-20 inline-flex -rotate-3 items-center gap-2.5 rounded-2xl border border-white/20 bg-[#FF8A5C] px-4 py-2.5 text-white shadow-xl transition-transform duration-300 group-hover:rotate-0">
                      <Sparkle className="size-4 shrink-0 text-[#FFD84D]" />
                      <div className="leading-tight">
                        <span className="block text-[0.6rem] font-extrabold tracking-widest text-white/80 uppercase">
                          Proof, not promises
                        </span>
                        <span className="block text-sm font-black tracking-tight">
                          You talk to the strategists
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="relative z-10 mt-9 border-t border-white/10 pt-6">
                    <p className="border-l-2 border-[#FF8A5C] pl-4 text-sm font-medium leading-relaxed text-[#FFF4DE]/85">
                      &ldquo;We don&apos;t just advise on the sidelines. We
                      engineer the exact creative, media, and funnel systems
                      your brand needs to outscale competitors.&rdquo;
                    </p>

                    <ul className="mt-6 space-y-2.5 text-xs font-medium text-[#FFF4DE]/75">
                      <li className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-[0.3rem] size-1.5 shrink-0 rounded-full bg-[#FF8A5C]"
                        />
                        Full digital ad-spend & competitor gap analysis
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-[0.3rem] size-1.5 shrink-0 rounded-full bg-[#FFD84D]"
                        />
                        Customized creative testing & hook architecture
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-[0.3rem] size-1.5 shrink-0 rounded-full bg-[#FF8A5C]"
                        />
                        Direct Slack channel with senior strategists
                      </li>
                    </ul>

                    <a
                      href={CONSULTATION_CALENDLY_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-[#FF8A5C] px-5 py-3 text-xs font-extrabold tracking-[0.16em] text-white uppercase shadow-lg transition-all duration-300 hover:bg-[#FFD84D] hover:text-[#132B3F] hover:shadow-xl active:scale-[0.98] focus-visible:ring-[3px] focus-visible:ring-[#FFF4DE]/60 outline-none"
                    >
                      Book a 30-minute consultation
                      <ArrowUpRight className="size-4" />
                    </a>
                    <p className="mt-3 text-center text-[0.7rem] font-semibold tracking-[0.1em] text-[#FFF4DE]/45 uppercase">
                      Complimentary · Zero obligation
                    </p>
                  </div>
                </div>
              </ScrollStaggerItem>
            </ScrollStagger>
          </div>

          {/* Right — the reason ledger */}
          <ScrollStagger className="lg:col-span-7">
            {WHY_CHOOSE.map(({ title, description }, index) => {
              const detail = REASON_DETAILS[index % REASON_DETAILS.length];
              const Icon = detail.icon;

              return (
                <ScrollStaggerItem
                  key={title}
                  y={24}
                  className="group border-t border-border pt-8 pb-8 first:border-t-0 last:pb-0"
                >
                  <article className="relative">
                    <div className="flex items-start gap-5 md:gap-7">
                      <span
                        aria-hidden="true"
                        className="text-[clamp(1.75rem,3.5vw,2.5rem)] leading-none font-black tracking-tighter text-foreground/20 transition-colors duration-500 group-hover:text-[#FF8A5C] motion-reduce:transition-none"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                          <h3 className="flex items-center gap-2.5 text-xl font-bold tracking-tight text-foreground md:text-2xl">
                            <Icon
                              aria-hidden="true"
                              className="size-5 shrink-0 text-muted-foreground transition-colors duration-500 group-hover:text-[#FF8A5C] motion-reduce:transition-none"
                            />
                            {title}
                          </h3>
                          <span className="text-[0.68rem] font-extrabold tracking-[0.14em] text-muted-foreground uppercase">
                            {detail.metric}
                          </span>
                        </div>

                        <p className="mt-2 max-w-[54ch] leading-relaxed text-muted-foreground md:text-base">
                          {description}
                        </p>

                        <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-1.5">
                          {detail.capabilities.map((capability) => (
                            <li
                              key={capability}
                              className="flex items-center gap-2 text-[0.72rem] font-medium tracking-[0.06em] text-foreground/70 uppercase"
                            >
                              <span
                                aria-hidden="true"
                                className="h-px w-3 bg-border transition-colors duration-500 group-hover:bg-[#FF8A5C] motion-reduce:transition-none"
                              />
                              {capability}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <SketchArrow
                        aria-hidden="true"
                        className="mt-1 hidden size-7 shrink-0 -translate-x-2 text-[#FF8A5C] opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-80 md:block motion-reduce:translate-x-0 motion-reduce:opacity-80 motion-reduce:transition-none"
                      />
                    </div>
                  </article>
                </ScrollStaggerItem>
              );
            })}
          </ScrollStagger>
        </div>

        {/* Tilted proof ribbon */}
        <ScrollStagger className="mt-20">
          <ScrollStaggerItem y={18}>
            <div className="relative">
              <div className="relative h-12 overflow-hidden border-y-2 border-[#132B3F] bg-[#132B3F] text-[#FFF4DE] md:h-14">
                <div
                  className="flex w-max items-center gap-6 py-2 text-[clamp(0.95rem,2vw,1.35rem)] leading-none font-black tracking-tight whitespace-nowrap uppercase motion-reduce:paused"
                  style={{ animation: "brand-marquee 38s linear infinite" }}
                >
                  <div className="flex shrink-0 items-center gap-6">
                    {ribbon}
                    {ribbon}
                  </div>
                </div>
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-full bg-linear-to-r from-background via-transparent to-background opacity-80"
              />
            </div>
          </ScrollStaggerItem>
        </ScrollStagger>
      </div>
    </section>
  );
}
