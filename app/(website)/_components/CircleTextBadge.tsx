import { cn } from "@/lib/utils";
import { Sparkle } from "./Doodles";

type CircleTextBadgeProps = {
  id: string;
  words: string;
  textClass: string;
  size: string;
  className?: string;
  duration?: number;
  reverse?: boolean;
  centerIcon?: boolean;
};

export default function CircleTextBadge({
  id,
  words,
  textClass,
  size,
  className,
  duration = 18,
  reverse = false,
  centerIcon = true,
}: CircleTextBadgeProps) {
  const loops = `${words} ${words} ${words} ${words}`;

  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute", size, className)}
    >
      <svg
        viewBox="0 0 120 120"
        aria-hidden="true"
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
      {centerIcon ? (
        <div className="absolute inset-0 flex items-center justify-center">
          <Sparkle className="doodle-drift size-5 text-[#FF8A5C] md:size-6" />
        </div>
      ) : null}
    </div>
  );
}
