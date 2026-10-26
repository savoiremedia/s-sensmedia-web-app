"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef, type CSSProperties, type ReactNode } from "react";

type ScrollShapeProps = {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  rotate?: number;
  drift?: number;
  ariaHidden?: boolean;
};

export default function ScrollShape({
  children,
  className,
  style,
  rotate = 0,
  drift = 0,
  ariaHidden = true,
}: ScrollShapeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const rotation = useTransform(
    scrollYProgress,
    [0, 1],
    reduced ? [0, 0] : [-rotate / 2, rotate / 2],
  );
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    reduced ? ["0%", "0%"] : [`${drift * 100}%`, `${-drift * 100}%`],
  );

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ ...style, rotate: rotation, y }}
      aria-hidden={ariaHidden || undefined}
      inert={ariaHidden}
    >
      {children}
    </motion.div>
  );
}
