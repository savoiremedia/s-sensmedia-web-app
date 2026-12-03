"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import CircleTextBadge from "@/app/(website)/_components/CircleTextBadge";
import {
  DoodleLayer,
  Halftone,
  Orbit,
  PlusGrid,
  Sparkle,
  Squiggle,
  Star,
  Target,
} from "@/app/(website)/_components/Doodles";
import CrossedRibbons from "@/components/CrossedRibbons";
import TypingText from "@/components/TypingText";

const HEADLINE = [
  { text: "This", accent: false },
  { text: "page", accent: false },
  { text: "went", accent: false },
  { text: "missing.", accent: true },
] as const;

const MESSAGES = [
  "Searching the entire site…",
  "0 results found for this URL",
  "The page may have moved — or never existed",
  "Getting you back on track…",
] as const;

const RIBBON_WORDS = [
  "PAGE NOT FOUND",
  "LOST IN THE WEB",
  "404",
  "WRONG TURN",
  "STAY A WHILE",
];

const DIGIT_CARDS = [
  { digit: "4", tone: "bg-[#132B3F] text-[#FFF4DE]", rotate: -7 },
  { digit: "0", tone: "bg-[#FFD84D] text-[#132B3F]", rotate: 4 },
  { digit: "4", tone: "bg-[#FF8A5C] text-white", rotate: -3 },
] as const;

const QUICK_LINKS = [
  { label: "Our Story", href: "/our-story" },
  { label: "Work", href: "/portfolio" },
  { label: "Blogs", href: "/blogs" },
  { label: "Contact", href: "/contact-us" },
];

function Magnifier({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      aria-hidden="true"
      className={className}
      fill="none"
    >
      <circle cx="20" cy="20" r="13" fill="#FFD84D" fillOpacity="0.55" />
      <circle cx="20" cy="20" r="13" stroke="#132B3F" strokeWidth="4" />
      <path
        d="M30 30l11 11"
        stroke="#132B3F"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M14.5 17.5a6.5 6.5 0 0 1 5-3.5"
        stroke="#FFF4DE"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function NotFoundScene() {
  const reduced = useReducedMotion() ?? false;
  const pathname = usePathname();
  const [path, setPath] = useState("");
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    setPath(pathname);
  }, [pathname]);

  useEffect(() => {
    if (reduced) return;
    const timer = setInterval(() => {
      setMessageIndex((n) => (n + 1) % MESSAGES.length);
    }, 4200);
    return () => clearInterval(timer);
  }, [reduced]);

  return (
    <div className="relative flex min-h-svh flex-col overflow-hidden bg-[#FFF4DE] text-[#132B3F]">
      <div
        aria-hidden="true"
        className="hero-dots absolute inset-0 opacity-70"
      />

      <DoodleLayer>
        <Halftone className="absolute top-6 right-[8%] hidden size-16 text-[#132B3F]/15 lg:block" />
        <Orbit className="absolute bottom-32 left-[5%] hidden size-24 text-[#FF8A5C]/25 lg:block" />
        <PlusGrid className="absolute top-[32%] right-[4%] hidden size-14 text-[#132B3F]/15 xl:block" />
        <Sparkle
          className="doodle-drift absolute top-24 left-[14%] hidden size-6 text-[#FFD84D] lg:block"
          style={{ animationDelay: "1.2s" }}
        />
        <Star
          className="doodle-drift absolute right-[15%] bottom-44 hidden size-5 text-[#FF8A5C]/70 md:block"
          style={{ animationDelay: "2.6s" }}
        />
        <Target
          className="doodle-drift absolute top-[46%] left-[3%] hidden size-10 text-[#FFD84D]/60 md:block"
          style={{ animationDelay: "0.8s" }}
        />
        <Squiggle className="absolute right-[7%] bottom-24 hidden w-32 text-[#132B3F]/20 lg:block" />
      </DoodleLayer>

      <header className="relative z-10 flex items-center justify-between gap-4 px-5 pt-5 md:px-8">
        <Link
          href="/"
          className="shrink-0 rounded-xl outline-none focus-visible:ring-[3px] focus-visible:ring-[#FF8A5C]/60"
        >
          <Image
            src="/logo.avif"
            alt="S-Sense Media logo"
            width={100}
            height={100}
            priority
            title="S-Sense Media"
            className="h-auto w-20 md:w-24"
          />
        </Link>
        <span className="inline-flex rotate-2 items-center rounded-full border-2 border-dashed border-[#132B3F] bg-white px-4 py-2 text-[0.65rem] font-extrabold tracking-[0.2em] text-[#132B3F] uppercase shadow-md">
          Error 404
        </span>
      </header>

      <main className="relative z-10 mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center gap-7 px-5 py-10 text-center md:gap-9">
        {/* ── Search scene ─────────────────────────────────────────── */}
        <motion.div
          className="relative w-full max-w-lg"
          initial={reduced ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            reduced
              ? { duration: 0 }
              : { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
          }
        >
          <div className="flex items-center gap-3 rounded-2xl border-[3px] border-[#132B3F] bg-white px-4 py-3.5 text-left shadow-[7px_7px_0_0_#132B3F]">
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#FFD84D] text-[#132B3F]">
              <Search className="size-5" strokeWidth={3} />
            </span>
            <span className="min-w-0 flex-1 truncate font-mono text-sm text-[#132B3F] md:text-base">
              <span aria-hidden="true" className="text-[#132B3F]/40">
                &gt;{" "}
              </span>
              {path ? (
                <TypingText key={path} delay={0.35} speed={0.04}>
                  {path}
                </TypingText>
              ) : (
                <span aria-hidden="true" className="opacity-0">
                  .
                </span>
              )}
              <span
                aria-hidden="true"
                className="ml-0.5 inline-block h-[1em] w-[0.5em] translate-y-[0.12em] bg-[#FF8A5C] animate-pulse motion-reduce:animate-none"
              />
            </span>
            <span className="shrink-0 rounded-full bg-[#FF8A5C] px-3 py-1 text-[0.6rem] font-extrabold tracking-[0.14em] text-white uppercase">
              0 results
            </span>
          </div>

          {/* dashed trail + scanning magnifier */}
          <div aria-hidden="true" className="relative mt-4 h-20">
            <svg
              viewBox="0 0 400 64"
              preserveAspectRatio="none"
              aria-hidden="true"
              focusable="false"
              className="absolute inset-x-0 bottom-8 h-16 w-full"
            >
              <path
                d="M6 42C70 10 130 10 200 32s130 24 194-8"
                fill="none"
                stroke="#132B3F"
                strokeOpacity="0.35"
                strokeWidth="3"
                strokeDasharray="9 11"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
            <motion.div
              className="absolute bottom-1 left-0"
              initial={
                reduced
                  ? { left: "42%", rotate: -6 }
                  : { left: "2%", rotate: -12 }
              }
              animate={
                reduced
                  ? { left: "42%", rotate: -6 }
                  : {
                      left: ["2%", "84%"],
                      y: [0, -8, 0],
                      rotate: [-12, 10, -12],
                    }
              }
              transition={
                reduced
                  ? { duration: 0 }
                  : {
                      duration: 5.5,
                      repeat: Infinity,
                      repeatType: "reverse",
                      ease: "easeInOut",
                    }
              }
            >
              <Magnifier className="size-12 md:size-14" />
            </motion.div>
          </div>
        </motion.div>

        {/* ── Sticker 404 ──────────────────────────────────────────── */}
        <div className="relative flex items-end justify-center gap-3 md:gap-5">
          <CircleTextBadge
            id="nf-circle-lost"
            words="404 • lost & found • "
            textClass="fill-[#132B3F]"
            size="size-28 md:size-36"
            className="absolute -top-16 -left-28 hidden lg:block"
            duration={16}
          />
          {DIGIT_CARDS.map((card, i) => (
            <motion.div
              key={`${card.digit}-${i}`}
              initial={
                reduced ? false : { opacity: 0, y: -70, scale: 0.55, rotate: 0 }
              }
              animate={{ opacity: 1, y: 0, scale: 1, rotate: card.rotate }}
              transition={
                reduced
                  ? { duration: 0 }
                  : {
                      type: "spring",
                      stiffness: 260,
                      damping: 15,
                      delay: 0.18 + i * 0.12,
                    }
              }
            >
              <div
                className={`hero-sticker rounded-[1.4rem] border-[3px] border-[#132B3F] px-4 py-1 shadow-[7px_7px_0_0_#132B3F] md:px-6 ${card.tone}`}
                style={{ animationDelay: `${i * 0.7}s` }}
              >
                <span className="block text-[clamp(3.2rem,11vw,6.5rem)] leading-[1.15] font-black">
                  {card.digit}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ── Headline ─────────────────────────────────────────────── */}
        <h1 className="max-w-[20ch] text-[clamp(1.9rem,5.6vw,3.4rem)] leading-[1.08] font-black tracking-tight">
          {HEADLINE.map((word, i) => (
            <span
              key={word.text}
              className="inline-block overflow-hidden pb-[0.16em] -mb-[0.16em] mr-[0.26em] last:mr-0"
            >
              <motion.span
                className={`inline-block ${word.accent ? "text-[#FF8A5C]" : ""}`}
                initial={reduced ? false : { y: "130%" }}
                animate={{ y: 0 }}
                transition={
                  reduced
                    ? { duration: 0 }
                    : {
                        duration: 0.7,
                        delay: 0.5 + i * 0.08,
                        ease: [0.22, 1, 0.36, 1],
                      }
                }
              >
                {word.text}
              </motion.span>
            </span>
          ))}
        </h1>

        {/* ── Ticker ───────────────────────────────────────────────── */}
        <div className="min-h-[1.6em] max-w-md">
          <p className="sr-only">The page you requested could not be found.</p>
          <p
            aria-hidden="true"
            className="font-mono text-xs tracking-tight text-[#132B3F]/60 md:text-sm"
          >
            <TypingText
              key={`${reduced}-${messageIndex}`}
              delay={0.2}
              speed={0.028}
            >
              {reduced ? MESSAGES[0] : MESSAGES[messageIndex]}
            </TypingText>
          </p>
        </div>

        {/* ── CTAs ─────────────────────────────────────────────────── */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-2.5"
          initial={reduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            reduced
              ? { duration: 0 }
              : { duration: 0.55, delay: 0.9, ease: [0.22, 1, 0.36, 1] }
          }
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-[#FF8A5C] px-5 py-3 text-xs font-extrabold tracking-[0.16em] text-white uppercase shadow-lg transition-colors duration-300 hover:bg-[#132B3F] focus-visible:ring-[3px] focus-visible:ring-[#132B3F]/40 outline-none"
          >
            Back to home
            <ArrowRight className="size-4" />
          </Link>
          {QUICK_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="inline-flex items-center gap-1.5 rounded-full border-2 border-dashed border-[#132B3F]/50 px-4 py-3 text-xs font-extrabold tracking-[0.16em] text-[#132B3F] uppercase transition-colors duration-300 hover:border-[#132B3F] hover:bg-[#132B3F] hover:text-[#FFF4DE] focus-visible:ring-[3px] focus-visible:ring-[#FF8A5C]/60 outline-none"
            >
              {link.label}
              <ArrowUpRight className="size-3.5" />
            </Link>
          ))}
        </motion.div>
      </main>

      <CrossedRibbons words={RIBBON_WORDS} className="relative z-10" />
    </div>
  );
}
