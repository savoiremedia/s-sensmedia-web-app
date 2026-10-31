"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { MapPin, Quote } from "lucide-react";
import Reveal from "@/components/Reveal";
import ScrollShape from "@/components/ScrollShape";
import { CAREER_STATS } from "@/lib/constant/careers";
import { TEAM_MEMBERS } from "@/lib/constant/team";
import {
  DoodleLayer,
  PlusGrid,
  Sparkle,
  Squiggle,
} from "@/app/(website)/_components/Doodles";
import SealBadge from "./SealBadge";

const teamCount = CAREER_STATS[0]?.value ?? "25+";
const brandCount = CAREER_STATS[1]?.value ?? "100+";

export default function MeetTeam() {
  const wallRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: wallRef,
    offset: ["start end", "start center"],
  });

  const leftX = useTransform(
    scrollYProgress,
    [0, 1],
    reduced ? ["0%", "0%"] : ["-14%", "0%"],
  );
  const rightX = useTransform(
    scrollYProgress,
    [0, 1],
    reduced ? ["0%", "0%"] : ["14%", "0%"],
  );
  const leftRotate = useTransform(
    scrollYProgress,
    [0, 1],
    reduced ? [0, 0] : [-5, -2.5],
  );
  const rightRotate = useTransform(
    scrollYProgress,
    [0, 1],
    reduced ? [0, 0] : [5, 2.5],
  );
  const fade = useTransform(scrollYProgress, [0.45, 1], [0.4, 1]);

  return (
    <section
      id="meet-the-team"
      className="relative overflow-x-clip border-t border-dashed border-[#132B3F]/20 py-16 md:px-10 md:py-24"
      aria-label="Meet the team"
    >
      <DoodleLayer>
        <PlusGrid className="absolute top-14 left-[5%] hidden size-14 text-[#132B3F]/10 lg:block" />
        <ScrollShape
          rotate={-32}
          drift={-0.05}
          className="absolute top-24 right-[7%] hidden size-5 text-[#FF8A5C]/60 md:block"
        >
          <Sparkle className="doodle-drift size-full" />
        </ScrollShape>
        <Sparkle
          aria-hidden="true"
          className="doodle-drift absolute bottom-16 left-[9%] hidden size-3 text-[#FFD84D] lg:block"
          style={{ animationDelay: "1.6s" }}
        />
      </DoodleLayer>

      <SealBadge
        id="careers-team-seal"
        words="One team •"
        textClass="fill-[#FF8A5C]"
        size="size-24"
        duration={0}
        spin={false}
        className="top-16 right-[4%] hidden lg:block"
      />

      <div className="relative mx-auto max-w-7xl">
        <Reveal>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <p className="inline-flex -rotate-1 items-center rounded-full border-2 border-dashed border-[#132B3F] bg-[#FFD84D] px-4 py-2 text-[0.65rem] font-extrabold tracking-[0.2em] text-[#132B3F] uppercase shadow-md">
              The studio
            </p>
            <p className="text-xs font-bold tracking-[0.2em] text-[#132B3F]/55 uppercase">
              Ambernath, Mumbai
            </p>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <h2 className="text-[clamp(2rem,5vw,3.75rem)] leading-[1.05] font-black tracking-tight text-[#132B3F]">
              Meet the team working
              <span className="block text-[#132B3F]/40">
                behind every launch.
              </span>
            </h2>
            <Squiggle aria-hidden="true" className="mt-6 w-36 text-[#FF8A5C]" />
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-5 lg:pt-3">
            <p className="max-w-md leading-relaxed text-[#132B3F]/75">
              Our team is a group of talents solving real customer problems with
              sincerity. Every member brings their own craft to the table -
              smart, skilled, and genuinely invested in the work we put out.
            </p>
          </Reveal>
        </div>
      </div>

      {/* Sticker wall: three cards slide in from opposite sides and settle
          into a readable row. Transforms only - no image, no layout thrash. */}
      <div
        ref={wallRef}
        className="relative mx-auto mt-14 max-w-7xl lg:mt-16 lg:h-[120vh]"
      >
        <div className="lg:sticky lg:top-[16vh]">
          <motion.div style={{ opacity: fade }} className="grid gap-5 md:grid-cols-3 md:gap-6">
            <motion.article
              style={{ x: leftX, rotate: leftRotate }}
              className="relative rounded-[1.75rem] border border-[#132B3F]/10 bg-[#FFF4DE] p-6 shadow-lg shadow-[#132B3F]/5 sm:p-7"
            >
              <span
                aria-hidden="true"
                className="absolute -top-2.5 left-8 h-5 w-16 -rotate-6 bg-[#132B3F]/10"
              />
              <Quote
                aria-hidden="true"
                className="size-7 text-[#FF8A5C]"
              />
              <p className="mt-4 text-xl leading-[1.25] font-black tracking-tight text-[#132B3F] text-balance sm:text-2xl">
                Ideas travel fast here. So does honest feedback.
              </p>
              <p className="mt-6 text-[0.6rem] font-extrabold tracking-[0.18em] text-[#132B3F]/50 uppercase">
                Studio culture
              </p>
            </motion.article>

            <article className="relative flex flex-col justify-between rounded-[1.75rem] bg-[#FF8A5C] p-6 text-white shadow-xl shadow-[#FF8A5C]/25 sm:p-7 md:mt-6">
              <span
                aria-hidden="true"
                className="absolute -top-2.5 right-8 h-5 w-16 rotate-6 bg-white/25"
              />
              <div className="flex items-start justify-between gap-4">
                <p className="text-[0.6rem] font-extrabold tracking-[0.18em] uppercase text-white/70">
                  The numbers
                </p>
                <Sparkle
                  aria-hidden="true"
                  className="doodle-drift size-4 text-[#FFD84D]"
                />
              </div>
              <div className="mt-10">
                <p className="text-[clamp(2.75rem,6vw,3.75rem)] leading-none font-black tracking-tight tabular-nums">
                  {teamCount}
                </p>
                <p className="mt-1 text-sm font-bold tracking-tight text-white/85">
                  people across creative, marketing and tech.
                </p>
                <p className="mt-5 border-t border-dashed border-white/30 pt-4 text-sm leading-relaxed text-white/80">
                  {brandCount} brands served since 2020 - most of them still on
                  retainer.
                </p>
              </div>
            </article>

            <motion.article
              style={{ x: rightX, rotate: rightRotate }}
              className="relative rounded-[1.75rem] bg-[#FFD84D] p-6 text-[#132B3F] shadow-xl shadow-[#FFD84D]/30 sm:p-7 md:mt-3"
            >
              <span
                aria-hidden="true"
                className="absolute -top-2.5 left-10 h-5 w-14 -rotate-3 bg-[#132B3F]/10"
              />
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#132B3F] px-3 py-1.5 text-[0.6rem] font-extrabold tracking-[0.16em] text-[#FFF4DE] uppercase">
                <MapPin aria-hidden="true" className="size-3" />
                Ambernath
              </span>
              <p className="mt-5 text-2xl leading-[1.15] font-black tracking-tight text-balance">
                One studio, every craft.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#132B3F]/75">
                Hybrid weeks, on-site shoot days, and a very serious snacks
                programme. You will be in the room when the work is decided.
              </p>
              <p className="mt-6 text-[0.6rem] font-extrabold tracking-[0.18em] text-[#132B3F]/55 uppercase">
                Mumbai, India
              </p>
            </motion.article>
          </motion.div>

          <Reveal delay={0.1}>
            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-dashed border-[#132B3F]/20 pt-6">
              <p className="text-[0.65rem] font-extrabold tracking-[0.18em] text-[#132B3F]/50 uppercase">
                The people you&rsquo;ll sit next to
              </p>
              <ul className="flex flex-wrap items-center gap-2">
                {TEAM_MEMBERS.map((member) => (
                  <li
                    key={member.name}
                    title={`${member.name} - ${member.role}`}
                    className="inline-flex items-center gap-2 rounded-full border border-[#132B3F]/15 bg-white px-3 py-1.5 text-[0.65rem] font-bold tracking-[0.1em] text-[#132B3F]/70 uppercase"
                  >
                    <span className="size-1.5 rounded-full bg-[#FF8A5C]" />
                    {member.initials}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
