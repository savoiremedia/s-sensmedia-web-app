"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { type ReactNode, useRef, useState } from "react";
import HeroBackdrop from "@/components/HeroBackdrop";
import RollingText from "@/components/RollingText";
import { SCROLL_EASE } from "@/components/ScrollReveal";
import ScrollShape from "@/components/ScrollShape";
import { buttonVariants } from "@/components/ui/button";
import { getProject } from "@/lib/constant/portfolio";
import { cn } from "@/lib/utils";
import { DoodleLayer, Halftone, Orbit, PlusGrid, Sparkle } from "./Doodles";

const TILE_PROJECT = getProject("urban-tadka-influencers");

const HERO_LINE = {
  hidden: { opacity: 0, y: 56 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: SCROLL_EASE },
  },
};

export default function HomeHero() {
  const [headlineActive, setHeadlineActive] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.35]);

  return (
    <section
      ref={sectionRef}
      className="relative isolate overflow-hidden px-2 pt-6 pb-14 md:px-6 md:pt-10 md:pb-20"
    >
      <HeroBackdrop accent />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-48 left-1/2 -z-10 size-[36rem] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -bottom-40 -z-10 size-96 rounded-full bg-primary/10 blur-3xl"
      />

      <motion.div
        className="relative mx-auto flex max-w-6xl flex-col items-center text-center"
        style={{
          y: reduced ? 0 : contentY,
          opacity: reduced ? 1 : contentOpacity,
        }}
      >
        <motion.p
          variants={HERO_LINE}
          initial="hidden"
          animate="show"
          className="text-xs font-semibold tracking-[0.22em] text-primary uppercase sm:text-sm"
        >
          Digital marketing Agency - Mumbai
        </motion.p>

        <DoodleLayer className="z-10">
          <ScrollShape
            rotate={-48}
            drift={0.16}
            className="absolute top-[2%] left-[6%] size-5 text-primary/70 md:size-7"
          >
            <Sparkle className="hero-sticker size-full" />
          </ScrollShape>
          <ScrollShape
            rotate={36}
            drift={-0.1}
            className="absolute top-[10%] right-[9%] size-3 text-foreground/40 md:size-5"
          >
            <Sparkle
              className="hero-sticker size-full"
              style={{ animationDelay: "1.2s" }}
            />
          </ScrollShape>
          <ScrollShape
            rotate={-64}
            drift={0.12}
            className="absolute top-[-6%] left-[-7%] size-32 text-primary/30 md:size-44"
          >
            <Orbit className="size-full" />
          </ScrollShape>
          <ScrollShape
            rotate={44}
            drift={-0.14}
            className="absolute right-[3%] bottom-[10%] size-14 text-foreground/20 md:size-20"
          >
            <PlusGrid className="size-full" />
          </ScrollShape>
          <ScrollShape
            rotate={30}
            drift={0.1}
            className="absolute bottom-[2%] left-[4%] size-14 text-primary/20 md:size-20"
          >
            <Halftone className="size-full" />
          </ScrollShape>
        </DoodleLayer>

        <motion.div
          className="relative mt-8 w-full"
          onMouseEnter={() => setHeadlineActive(true)}
          onMouseLeave={() => setHeadlineActive(false)}
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: {
              transition: { staggerChildren: 0.12, delayChildren: 0.25 },
            },
          }}
        >
          <Sticker
            nearClass="top-[14%] left-[10%] -rotate-20"
            farClass="top-0 left-[2%] -rotate-12"
            className="bg-primary text-primary-foreground shadow-primary/25"
            delay="0s"
            active={headlineActive}
          >
            Strategy
          </Sticker>
          <Sticker
            nearClass="top-[16%] right-[7%] rotate-20"
            farClass="top-[2%] right-[1%] rotate-6"
            className="bg-foreground text-background shadow-foreground/20"
            delay="1.4s"
            active={headlineActive}
          >
            Proven results
          </Sticker>
          <Sticker
            nearClass="bottom-[20%] right-[12%] -rotate-3"
            farClass="bottom-[12%] right-[5%] -rotate-6"
            className="border border-border bg-background text-foreground shadow-primary/15"
            delay="2.6s"
            active={headlineActive}
          >
            Marketing
          </Sticker>

          <h1 className="text-[clamp(2.5rem,8.6vw,6.5rem)] leading-[0.92] font-black tracking-tighter uppercase text-balance">
            <motion.span variants={HERO_LINE} className="block">
              Transforming
            </motion.span>
            <motion.span variants={HERO_LINE} className="block">
              <span className="text-primary">Ideas</span> into real world
            </motion.span>
            <motion.span
              variants={HERO_LINE}
              className="mt-3 flex items-center justify-center gap-4 md:gap-6"
            >
              {TILE_PROJECT ? (
                <Link
                  href={`/portfolio/${TILE_PROJECT.slug}`}
                  aria-label={`Case study: ${TILE_PROJECT.client}`}
                  className="group/tile relative block size-16 shrink-0 -rotate-6 overflow-hidden rounded-xl bg-muted shadow-lg ring-4 ring-background md:size-24"
                >
                  <Image
                    src={TILE_PROJECT.cover.src}
                    alt=""
                    fill
                    sizes="96px"
                    priority
                    className="object-cover transition-transform duration-500 ease-out group-hover/tile:scale-105 motion-reduce:transition-none"
                  />
                </Link>
              ) : null}
              <span className="relative">
                Results
                <svg
                  aria-hidden="true"
                  viewBox="0 0 200 14"
                  preserveAspectRatio="none"
                  className="absolute -bottom-1 left-0 h-2 w-full text-primary md:-bottom-2 md:h-3"
                >
                  <path
                    d="M5 8.5C42 4 86 2.2 126 4.6c25 1.5 49 4.1 69 7"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M18 11.5C55 7.8 100 6.4 138 8.4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    opacity="0.5"
                  />
                </svg>
              </span>
            </motion.span>
          </h1>
        </motion.div>

        <motion.p
          variants={HERO_LINE}
          initial="hidden"
          animate="show"
          transition={{ ...HERO_LINE.show.transition, delay: 0.55 }}
          className="mt-8 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg"
        >
          S-Sense Media is a 360° digital marketing solution in Ambernath. We
          build the brand, run the campaigns behind it, and design the website
          it lives in - one team for the whole journey.
        </motion.p>

        <motion.div
          variants={HERO_LINE}
          initial="hidden"
          animate="show"
          transition={{ ...HERO_LINE.show.transition, delay: 0.68 }}
          className="mt-10 inline-flex rounded-full p-2 ring-1 ring-foreground/10"
        >
          <Link
            href="/contact-us"
            className={cn(
              buttonVariants({ variant: "default", size: "lg" }),
              "h-12 gap-3 rounded-full px-7 text-base sm:h-14 sm:px-9",
            )}
          >
            Book a call
            <ArrowRight className="size-4 sm:size-5" />
          </Link>
        </motion.div>

        <motion.div
          variants={HERO_LINE}
          initial="hidden"
          animate="show"
          transition={{ ...HERO_LINE.show.transition, delay: 0.8 }}
        >
          <Link
            href="/portfolio/"
            className="group mt-6 inline-flex items-center gap-2 text-sm font-medium"
          >
            <RollingText>See the work behind it</RollingText>
            <ArrowUpRight
              aria-hidden="true"
              className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
            />
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}

function Sticker({
  children,
  nearClass,
  farClass,
  className,
  delay,
  active,
}: {
  children: ReactNode;
  nearClass: string;
  farClass: string;
  className?: string;
  delay: string;
  active: boolean;
}) {
  return (
    <span
      aria-hidden="true"
      style={{ animationDelay: delay }}
      className={cn(
        "hero-sticker absolute hidden rounded-2xl px-4 py-2 text-sm font-semibold tracking-tight shadow-lg transition-all duration-500 ease-out motion-reduce:animate-none motion-reduce:transition-none lg:block",
        active ? farClass : nearClass,
        className,
      )}
    >
      {children}
    </span>
  );
}
