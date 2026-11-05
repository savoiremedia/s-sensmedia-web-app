"use client";

import { useLenis } from "lenis/react";
import {
  type ReactNode,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import LoadingScreen from "@/components/LoadingScreen";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const VISITED_KEY = "sensmedia:initial-loader:visited";

const markVisited = () => {
  try {
    sessionStorage.setItem(VISITED_KEY, "1");
  } catch {
    // Storage unavailable (private mode) — the screen just plays every load.
  }
};

export default function InitialLoadingScreen({
  children,
}: {
  children: ReactNode;
}) {
  const [phase, setPhase] = useState<"loading" | "exiting" | "done">("loading");
  const [progress, setProgress] = useState(1);
  const lenis = useLenis();
  const active = phase !== "done";
  const skipRef = useRef(false);

  
  useIsomorphicLayoutEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(VISITED_KEY) === "1";
    } catch {
      // Storage unavailable — fall back to playing it every load.
    }
    if (seen) {
      skipRef.current = true;
      setPhase("done");
    }
  }, []);

  useEffect(() => {
    if (skipRef.current) return;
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
      animateCount(50, 100, 800, () => {
        markVisited();
        const reduced = window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches;
        if (reduced) {
          setPhase("done");
          return;
        }
        setPhase("exiting");
        dismissTimer = window.setTimeout(() => setPhase("done"), 1000);
      });
    };

    const handlePageLoad = () => {
      pageLoaded = true;
      if (firstHalfComplete) startFinalHalf();
    };


    animateCount(1, 50, 1200, () => {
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
    if (!active || skipRef.current) return;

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
  }, [active, lenis]);

  return (
    <>
      {children}
      {active && (
        <output
          aria-live="polite"
          data-initial-loader
          className="fixed inset-0 z-[200] touch-none overflow-hidden overscroll-none"
        >
          <span className="sr-only">
            Loading the site: {Math.round(progress)}%
          </span>
          <LoadingScreen progress={progress} exiting={phase === "exiting"} />
        </output>
      )}
    </>
  );
}
