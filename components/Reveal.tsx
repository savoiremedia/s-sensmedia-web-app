"use client";

import { motion } from "framer-motion";
import { type ReactNode, useEffect, useState } from "react";


export default function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
  once = true,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  once?: boolean;
}) {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setPrefersReducedMotion(media.matches);
    onChange();
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{
        once,
        margin: "0px 0px -12% 0px",
      }}
      transition={
        prefersReducedMotion
          ? { duration: 0, delay: 0, ease: "linear" }
          : { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }
      }
    >
      {children}
    </motion.div>
  );
}

export function RevealGroup({
  heading,
  content,
  className,
  contentClassName,
}: {
  heading: ReactNode;
  content: ReactNode;
  className?: string;
  contentClassName?: string;
}) {
  return (
    <>
      <Reveal className={className} y={20}>
        {heading}
      </Reveal>
      <Reveal className={contentClassName} delay={0.08}>
        {content}
      </Reveal>
    </>
  );
}
