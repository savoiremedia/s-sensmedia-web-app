"use client";

import {
  animate,
  useInView,
  useIsomorphicLayoutEffect,
  useReducedMotion,
} from "framer-motion";
import { useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const NUMBER_PATTERN = /^(\D*)(\d[\d,]*(?:\.\d+)?)(\D*)$/;

type ParsedValue = {
  prefix: string;
  suffix: string;
  target: number;
  decimals: number;
  grouped: boolean;
};

function parseValue(value: string): ParsedValue | null {
  const match = NUMBER_PATTERN.exec(value);
  if (!match) return null;

  const [, prefix, digits, suffix] = match;
  const target = Number(digits.replace(/,/g, ""));

  if (!Number.isFinite(target)) return null;

  const [whole, fraction = ""] = digits.split(".");

  return {
    prefix,
    suffix,
    target,
    decimals: fraction.length,
    grouped: whole.includes(","),
  };
}

function formatCount(count: number, parsed: ParsedValue): string {
  return count.toLocaleString("en-US", {
    minimumFractionDigits: parsed.decimals,
    maximumFractionDigits: parsed.decimals,
    useGrouping: parsed.grouped,
  });
}

type CountUpProps = {
  value: string;
  className?: string;
  duration?: number;
  delay?: number;
};

export default function CountUp({
  value,
  className,
  duration = 1.5,
  delay = 0,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const parsed = useMemo(() => parseValue(value), [value]);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const prefersReducedMotion = useReducedMotion();
  const [count, setCount] = useState(parsed?.target ?? 0);

  useIsomorphicLayoutEffect(() => {
    if (!parsed) return;

    if (prefersReducedMotion) {
      setCount(parsed.target);
      return;
    }

    if (!inView) {
      setCount(0);
      return;
    }

    setCount(0);

    const controls = animate(0, parsed.target, {
      duration,
      delay,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: setCount,
    });

    return () => controls.stop();
  }, [parsed, inView, prefersReducedMotion, duration, delay]);

  if (!parsed) {
    return <span className={className}>{value}</span>;
  }

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {parsed.prefix}
      {formatCount(count, parsed)}
      {parsed.suffix}
    </span>
  );
}
