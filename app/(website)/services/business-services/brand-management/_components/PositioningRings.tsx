"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useRef } from "react";

const RINGS = [54, 38, 22];

/**
 * Concentric "positioning target" that draws itself in on scroll — the
 * visual metaphor for "we start with positioning, everything else follows."
 * Decorative only; stroke inherits currentColor from the parent.
 */
export default function PositioningRings({
  className,
}: {
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const draw = useTransform(
    scrollYProgress,
    [0.1, 0.55],
    reduced ? [1, 1] : [0, 1],
  );
  const fade = useTransform(
    scrollYProgress,
    [0.1, 0.42],
    reduced ? [1, 1] : [0, 1],
  );

  return (
    <div ref={ref} aria-hidden="true" className={className}>
      <motion.svg
        viewBox="0 0 120 120"
        fill="none"
        className="size-full"
        style={{ opacity: fade }}
      >
        {RINGS.map((r) => (
          <motion.circle
            key={r}
            cx="60"
            cy="60"
            r={r}
            stroke="currentColor"
            strokeWidth="1.25"
            style={{ pathLength: draw }}
          />
        ))}
        <motion.circle
          cx="60"
          cy="60"
          r="5"
          fill="currentColor"
          style={{ opacity: fade }}
        />
      </motion.svg>
    </div>
  );
}
