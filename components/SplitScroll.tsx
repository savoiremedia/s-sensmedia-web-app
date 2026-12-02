"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type SplitScrollStat = {
  value: string;
  label: string;
};

type SplitScrollProps = {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  href: string;
  linkLabel?: string;
  image: { src: string; alt: string };
  stats?: SplitScrollStat[];
  watermark?: string;
  className?: string;
};

export default function SplitScroll({
  eyebrow,
  title,
  description,
  href,
  linkLabel = "View the case study",
  image,
  stats,
  watermark = "WORK",
  className,
}: SplitScrollProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Meet-in-the-middle timeline: text rises and media descends until
  // they settle side by side (~42%), hold readable together, then leave
  // as one unit so the copy/image pairing always stays obvious.
  const textY = useTransform(
    scrollYProgress,
    [0.18, 0.42, 0.9, 1],
    reduced ? ["0vh", "0vh", "0vh", "0vh"] : ["42vh", "0vh", "0vh", "-6vh"],
  );
  const mediaY = useTransform(
    scrollYProgress,
    [0.18, 0.42, 0.9, 1],
    reduced ? ["0vh", "0vh", "0vh", "0vh"] : ["-32vh", "0vh", "0vh", "-6vh"],
  );
  const mediaScale = useTransform(
    scrollYProgress,
    [0.18, 0.5, 1],
    reduced ? [1, 1, 1] : [0.94, 1, 1],
  );
  const watermarkY = useTransform(
    scrollYProgress,
    [0, 1],
    ["12%", "-12%"],
  );
  const textOpacity = useTransform(
    scrollYProgress,
    [0.18, 0.34, 0.9, 1],
    [0, 1, 1, 0],
  );
  const mediaOpacity = useTransform(
    scrollYProgress,
    [0.18, 0.32, 0.9, 1],
    reduced ? [1, 1, 1, 1] : [0, 1, 1, 0],
  );

  return (
    <section
      ref={sectionRef}
      className={cn("relative h-[220vh] border-t", className)}
    >
      <div className="sticky top-0 flex h-screen items-center overflow-hidden px-2 md:px-10">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[clamp(6rem,20vw,18rem)] leading-none font-black tracking-tight text-foreground/5 uppercase select-none"
        >
          <motion.span className="block" style={{ y: reduced ? 0 : watermarkY }}>
            {watermark}
          </motion.span>
        </span>

        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 md:grid-cols-2 md:gap-14">
          <motion.div
            className="relative z-10 order-2 md:order-1"
            style={{ y: textY, opacity: textOpacity }}
          >
            <p className="text-xs font-semibold tracking-[0.22em] text-primary uppercase">
              {eyebrow}
            </p>
            <h3 className="mt-3 text-[clamp(1.75rem,4vw,3rem)] leading-tight font-semibold tracking-tight text-balance">
              <Link href={href} className="underline-offset-4 hover:underline">
                {title}
              </Link>
            </h3>
            {description ? (
              <p className="mt-4 max-w-lg leading-relaxed text-muted-foreground">
                {description}
              </p>
            ) : null}
            {stats?.length ? (
              <dl className="mt-6 flex gap-10 border-t border-border pt-5">
                {stats.map((stat, index) => (
                  <div key={stat.label}>
                    <dd className="text-xl font-semibold tabular-nums tracking-tight">
                      {stat.value}
                    </dd>
                    <dt className="mt-0.5 text-xs text-muted-foreground">
                      {stat.label}
                    </dt>
                  </div>
                ))}
              </dl>
            ) : null}
            <Link
              href={href}
              className="group mt-7 inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background transition-colors hover:bg-primary"
            >
              {linkLabel}
            </Link>
          </motion.div>

          <motion.div
            className="relative order-1 md:order-2"
            style={{ y: mediaY, scale: mediaScale, opacity: mediaOpacity }}
          >
            <div className="relative aspect-16/10 overflow-hidden rounded-3xl bg-muted shadow-2xl">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 768px) 45vw, calc(100vw - 40px)"
                priority
                className="object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
