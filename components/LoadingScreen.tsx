"use client";

import Image from "next/image";
import {
  Halftone,
  Orbit,
  PlusGrid,
  Sparkle,
  Squiggle,
  Star,
} from "@/app/(website)/_components/Doodles";

type Band = { color: string; from: "left" | "right" };

const BANDS: Band[] = [
  { color: "#FFF4DE", from: "left" },
  { color: "#FFD84D", from: "right" },
  { color: "#FF8A5C", from: "left" },
  { color: "#062b43", from: "right" },
  { color: "#FFD84D", from: "left" },
];


const STAGGER = 0.12;
const SPAN = 1 - STAGGER * (BANDS.length - 1);

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

export default function LoadingScreen({
  progress,
  exiting = false,
}: {
  progress: number;
  exiting?: boolean;
}) {
  const p = clamp01(progress / 100);
  const displayProgress = String(Math.min(100, Math.round(progress)));

  const chromeStyle = {
    opacity: exiting ? 0 : 1,
    transform: `scale(${exiting ? 0.92 : 1})`,
    transition: "opacity 420ms ease, transform 420ms cubic-bezier(.22,1,.36,1)",
  };

  const pop = (threshold: number) => clamp01((p - threshold) * 6);

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden bg-[#132B3F] text-[#FFF4DE]"
    >
      <div className="hero-dots absolute inset-0 opacity-60" />

      <div className="absolute inset-0 flex flex-col">
        {BANDS.map((band, i) => {
          const local = clamp01((p - i * STAGGER) / SPAN);
          const scale = 0.05 + 0.95 * local;
          const exitX = exiting
            ? band.from === "left"
              ? "-115%"
              : "115%"
            : "0%";

          return (
            <div
              key={`${band.color}-${i}`}
              className="relative min-h-0 flex-1 border-y-2 border-[#132B3F]"
              style={{
                transform: `translateX(${exitX})`,
                transition: exiting
                  ? `transform 650ms cubic-bezier(.7,0,.3,1) ${i * 60}ms`
                  : "none",
              }}
            >
              <div
                className="h-full w-full"
                style={{
                  background: band.color,
                  transformOrigin: band.from,
                  transform: `scaleX(${scale})`,
                }}
              />
            </div>
          );
        })}
      </div>

      <div
        className="pointer-events-none absolute inset-0 select-none"
        style={chromeStyle}
      >
        <Halftone className="absolute top-8 right-[9%] hidden size-16 text-[#FFF4DE]/25 md:block" />
        <Orbit className="absolute bottom-20 left-[7%] hidden size-24 text-[#FF8A5C]/45 lg:block" />
        <Sparkle
          className="doodle-drift absolute top-[26%] left-[13%] hidden size-7 text-[#FFD84D] md:block"
          style={{ animationDelay: "0.6s" }}
        />
        <Star
          className="doodle-drift absolute top-[20%] right-[16%] hidden size-5 text-[#FFF4DE]/80 md:block"
          style={{ animationDelay: "1.8s" }}
        />
        <div
          className="absolute right-[8%] bottom-[30%] hidden md:block"
          style={{ opacity: pop(0.3), transform: `scale(${pop(0.3)})` }}
        >
          <PlusGrid className="size-12 text-[#FFD84D]/70" />
        </div>
        <div
          className="absolute bottom-[16%] left-[18%] hidden lg:block"
          style={{ opacity: pop(0.55), transform: `scale(${pop(0.55)})` }}
        >
          <Squiggle className="w-32 text-[#FFF4DE]/60" />
        </div>
        <div
          className="absolute top-[34%] right-[22%] hidden lg:block"
          style={{ opacity: pop(0.8), transform: `scale(${pop(0.8)})` }}
        >
          <Sparkle className="size-10 text-[#FF8A5C]" />
        </div>
      </div>

      <div
        className="absolute inset-0 flex flex-col items-center justify-center gap-6 px-5"
        style={chromeStyle}
      >
        <Image
          src="/logo.avif"
          alt=""
          width={100}
          height={100}
          priority
          className="h-auto w-24 md:w-28"
        />

        <div
          className="border-[3px] border-[#132B3F] bg-[#FFF4DE] px-6 py-4 shadow-[10px_10px_0_0_#132B3F] md:px-9 md:py-6"
          style={{
            transform: `rotate(-3deg) scale(${exiting ? 0.86 : 1})`,
            transition:
              "transform 420ms cubic-bezier(.22,1,.36,1), opacity 420ms ease",
            opacity: exiting ? 0 : 1,
          }}
        >
          <span className="block text-[clamp(4rem,18vw,12rem)] leading-[0.82] font-black tracking-[-0.08em] tabular-nums text-[#132B3F]">
            {displayProgress}
            <span className="ml-[0.03em] text-[0.3em] tracking-tighter text-[#FF8A5C]">
              %
            </span>
          </span>
        </div>

        <p className="font-mono text-[0.65rem] font-bold tracking-[0.3em] text-[#FFF4DE]/70 uppercase md:text-xs">
          Loading the site
        </p>
      </div>

      <div
        className="absolute inset-x-0 bottom-0 h-2 bg-[#FFF4DE]/15"
        style={{ opacity: exiting ? 0 : 1, transition: "opacity 300ms ease" }}
      >
        <div className="h-full bg-[#FF8A5C]" style={{ width: `${p * 100}%` }} />
      </div>
    </div>
  );
}
