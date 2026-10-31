"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import {
  DoodleLayer,
  Orbit,
  Sparkle,
  Squiggle,
} from "@/app/(website)/_components/Doodles";
import HeroBackdrop from "@/components/HeroBackdrop";
import { SCROLL_EASE } from "@/components/ScrollReveal";
import ScrollShape from "@/components/ScrollShape";
import { buttonVariants } from "@/components/ui/button";

const HERO_LINE = {
  hidden: { opacity: 0, y: 56 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: SCROLL_EASE } },
};

const HERO_STAGGER = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.25 } },
};

export default function BrandHero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.35]);

  return (
    <section
      ref={ref}
      className="relative isolate overflow-hidden pb-14 md:px-10 md:pb-16"
    >
      <HeroBackdrop accent />
      <DoodleLayer>
        <ScrollShape
          rotate={38}
          drift={0.06}
          className="absolute top-10 right-[16%] size-5 text-primary/40"
        >
          <Sparkle className="doodle-drift size-full" />
        </ScrollShape>
        <ScrollShape
          rotate={-32}
          drift={-0.05}
          className="absolute right-6 bottom-10 hidden size-4 text-[#FF8A5C]/50 md:block"
        >
          <Sparkle className="doodle-drift size-full" />
        </ScrollShape>
        <ScrollShape
          rotate={-64}
          drift={0.12}
          className="absolute top-[-6%] left-[-7%] hidden size-32 text-primary/30 md:size-44"
        >
          <Orbit className="size-full" />
        </ScrollShape>
      </DoodleLayer>

      <motion.div
        className="relative mx-auto max-w-5xl"
        style={{
          y: reduced ? 0 : contentY,
          opacity: reduced ? 1 : contentOpacity,
        }}
      >
        <motion.div
          initial="hidden"
          animate="show"
          variants={HERO_STAGGER}
          className="relative"
        >
          <motion.p
            variants={HERO_LINE}
            className="text-xs font-semibold tracking-[0.22em] text-primary uppercase sm:text-sm"
          >
            Brand strategy &amp; identity
          </motion.p>

          <motion.h1
            variants={HERO_LINE}
            className="mt-8 text-[clamp(2.5rem,7vw,4.75rem)] leading-[0.98] font-black uppercase tracking-tight text-balance"
          >
            Brand management that makes you the obvious choice.
          </motion.h1>

          <motion.div variants={HERO_LINE} className="mt-4">
            <Squiggle aria-hidden="true" className="w-56 text-primary" />
          </motion.div>

          <motion.p
            variants={HERO_LINE}
            className="mt-6 max-w-[58ch] text-lg leading-relaxed text-muted-foreground"
          >
            A brand is more than a tagline and a logo - it&apos;s the reason
            people come back. We build, manage and grow brands end to end:
            positioning, identity, content and the campaigns that carry them.
          </motion.p>

          <motion.div
            variants={HERO_LINE}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Link
              href="/contact-us"
              className={buttonVariants({ variant: "default", size: "lg" })}
            >
              Get a free quote
              <ArrowRight />
            </Link>
            <Link
              href="/portfolio"
              className={buttonVariants({ variant: "outline", size: "lg" })}
            >
              See our case studies
              <ArrowUpRight />
            </Link>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
