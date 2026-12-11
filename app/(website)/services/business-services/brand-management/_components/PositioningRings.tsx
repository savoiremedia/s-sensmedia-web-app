"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useRef } from "react";

const RINGS = [54, 38, 22];

export type PositioningRingsData = {
  radii: typeof RINGS;
};

export const DEFAULT_DATA: PositioningRingsData = {
  radii: RINGS,
};

export default function PositioningRings({
  className,
  data = DEFAULT_DATA,
}: {
  className?: string;
  data?: PositioningRingsData;
}) {
  const { radii } = data;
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
        {radii.map((r) => (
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
