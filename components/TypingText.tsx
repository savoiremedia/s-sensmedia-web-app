"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";

export default function TypingText({
  children,
  delay = 0,
  speed = 0.018,
}: {
  children: string;
  delay?: number;
  speed?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.65 });
  const reducedMotion = useReducedMotion();

  if (reducedMotion) return <>{children}</>;

  return (
    <span ref={ref}>
      <span className="sr-only">{children}</span>
      <span aria-hidden="true">
        {Array.from(children).map((character, index) => (
          <motion.span
            key={`${character}-${index}`}
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.01, delay: delay + index * speed }}
          >
            {character}
          </motion.span>
        ))}
      </span>
    </span>
  );
}
