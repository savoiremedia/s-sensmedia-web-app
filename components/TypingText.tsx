"use client";

import { useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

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
  const reduced = useReducedMotion();
  const [length, setLength] = useState(0);

  useEffect(() => {
    if (reduced) {
      setLength(children.length);
      return;
    }
    if (!inView) {
      setLength(0);
      return;
    }

    let timer: ReturnType<typeof setInterval>;
    const start = setTimeout(() => {
      timer = setInterval(() => {
        setLength((n) => {
          if (n >= children.length) {
            clearInterval(timer);
            return n;
          }
          return n + 1;
        });
      }, speed * 1000);
    }, delay * 1000);

    return () => {
      clearTimeout(start);
      clearInterval(timer);
    };
  }, [inView, reduced, delay, speed, children.length]);

  if (reduced) return <>{children}</>;

  return (
    <span ref={ref}>
      <span aria-hidden="true">{children.slice(0, length)}</span>
      <span className="sr-only">{children}</span>
    </span>
  );
}
