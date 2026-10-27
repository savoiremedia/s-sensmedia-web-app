"use client";

import { useLenis } from "lenis/react";
import { type ReactNode, useEffect, useLayoutEffect, useState } from "react";
import LoadingScreen from "@/components/LoadingScreen";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export default function InitialLoadingScreen({
  children,
}: {
  children: ReactNode;
}) {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(1);
  const lenis = useLenis();

  useEffect(() => {
    let animationFrame = 0;
    let dismissTimer = 0;
    let pageLoaded = document.readyState === "complete";
    let firstHalfComplete = false;
    let finalHalfStarted = false;
    let cancelled = false;

    const animateCount = (
      from: number,
      to: number,
      duration: number,
      onComplete: () => void,
    ) => {
      const startedAt = performance.now();
      const tick = (now: number) => {
        if (cancelled) return;
        const elapsed = Math.min(1, (now - startedAt) / duration);
        const eased = 1 - (1 - elapsed) ** 3;
        setProgress(from + (to - from) * eased);
        if (elapsed < 1) animationFrame = window.requestAnimationFrame(tick);
        else onComplete();
      };
      animationFrame = window.requestAnimationFrame(tick);
    };

    const startFinalHalf = () => {
      if (finalHalfStarted) return;
      finalHalfStarted = true;
      animateCount(50, 100, 950, () => {
        dismissTimer = window.setTimeout(() => setIsLoading(false), 180);
      });
    };

    const handlePageLoad = () => {
      pageLoaded = true;
      if (firstHalfComplete) startFinalHalf();
    };

    // The loader always counts its first half. If the page takes longer, it
    // rests naturally at 50%; if it is already ready, the second half begins
    // as soon as this first stage finishes.
    animateCount(1, 50, 1300, () => {
      firstHalfComplete = true;
      if (pageLoaded) startFinalHalf();
    });

    if (!pageLoaded)
      window.addEventListener("load", handlePageLoad, { once: true });

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(animationFrame);
      window.clearTimeout(dismissTimer);
      window.removeEventListener("load", handlePageLoad);
    };
  }, []);

  useIsomorphicLayoutEffect(() => {
    if (!isLoading) return;

    const { body, documentElement } = document;
    const documentOverflow =
      documentElement.getAttribute("data-prev-overflow") ??
      documentElement.style.overflow;
    const documentScrollbarGutter =
      documentElement.getAttribute("data-prev-scrollbar-gutter") ??
      documentElement.style.scrollbarGutter;
    const bodyOverflow =
      body.getAttribute("data-prev-overflow") ?? body.style.overflow;

    body.style.overflow = "hidden";
    documentElement.style.overflow = "hidden";
    documentElement.style.scrollbarGutter = "stable";
    lenis?.stop();

    return () => {
      body.style.overflow = bodyOverflow;
      documentElement.style.overflow = documentOverflow;
      documentElement.style.scrollbarGutter = documentScrollbarGutter;
      documentElement.removeAttribute("data-prev-overflow");
      documentElement.removeAttribute("data-prev-scrollbar-gutter");
      body.removeAttribute("data-prev-overflow");
      lenis?.start();
    };
  }, [isLoading, lenis]);

  return (
    <>
      {children}
      {isLoading && (
        <output
          aria-live="polite"
          className="fixed inset-0 z-[100] touch-none overflow-hidden overscroll-none"
        >
          <span className="sr-only">
            Loading the site: {Math.round(progress)}%
          </span>
          <LoadingScreen progress={progress} />
        </output>
      )}
    </>
  );
}
