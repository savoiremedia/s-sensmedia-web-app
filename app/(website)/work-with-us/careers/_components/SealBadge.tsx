import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Sparkle } from "@/app/(website)/_components/Doodles";

/**
 * Spinning circular text seal - the device the contact page uses for
 * "Let's talk". Words repeat so the loop never gaps. Set spin={false} and
 * drive its rotation from scroll instead.
 */
export default function SealBadge({
  id,
  words,
  textClass = "fill-[#132B3F]",
  size = "size-32",
  className,
  duration = 18,
  reverse = false,
  spin = true,
  children,
}: {
  id: string;
  words: string;
  textClass?: string;
  size?: string;
  className?: string;
  duration?: number;
  reverse?: boolean;
  spin?: boolean;
  children?: ReactNode;
}) {
  const loops = `${words} ${words} ${words} ${words}`;

  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute", size, className)}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 120 120"
        className={cn(spin && "animate-spin motion-reduce:paused")}
        style={{
          animationDuration: `${duration}s`,
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        <defs>
          <path
            id={id}
            fill="none"
            d="M 60 60 m -40 0 a 40 40 0 1 1 80 0 a 40 40 0 1 1 -80 0"
          />
        </defs>
        <text
          className={cn("uppercase", textClass)}
          fontSize="10.5"
          fontWeight="800"
          letterSpacing="1.7"
        >
          <textPath href={`#${id}`}>{loops}</textPath>
        </text>
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        {children ?? <Sparkle className="doodle-drift size-6 text-[#FF8A5C]" />}
      </div>
    </div>
  );
}
