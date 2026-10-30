"use client";

import { cn } from "@/lib/utils";
import { Sparkle } from "@/app/(website)/_components/Doodles";

type CaseStudySealProps = {
  id: string;
  words: string;
  textClass: string;
  size?: string;
  className?: string;
  duration?: number;
  reverse?: boolean;
};

export default function CaseStudySeal({
  id,
  words,
  textClass,
  size = "size-40",
  className,
  duration = 18,
  reverse = false,
}: CaseStudySealProps) {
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
