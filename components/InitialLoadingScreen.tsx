"use client";

import { useLenis } from "lenis/react";
import { type ReactNode, useEffect, useLayoutEffect, useState } from "react";
import LoadingScreen from "@/components/LoadingScreen";

const MINIMUM_LOADING_DURATION = 1500;
// Hard cap on the screen. The `load` event waits for every subresource on
// the page (including the loading screen's own logo images), so a single
// hanging request - mostly seen in dev while assets compile on demand -
// can otherwise leave the screen covering the page forever.
const MAXIMUM_LOADING_DURATION = 5000;
const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export default function InitialLoadingScreen({
  children,
}: {
  children: ReactNode;
}) {
  const [minimumDurationElapsed, setMinimumDurationElapsed] = useState(false);
  const [pageLoaded, setPageLoaded] = useState(false);
  const isLoading = !minimumDurationElapsed || !pageLoaded;
  const lenis = useLenis();

  useEffect(() => {
    const minimumDurationTimeout = window.setTimeout(
      () => setMinimumDurationElapsed(true),
      MINIMUM_LOADING_DURATION,
    );
    // Belt and braces: the `load` event alone is not reliable enough to gate
    // the screen on. It may already have fired before this effect ran (the
    // readyState check covers that), and it can also be missed in edge cases
    // such as restoring from the back/forward cache, where readystatechange
    // still reflects "complete". The hard cap above guarantees the screen is
    // never stuck waiting.
    const maximumDurationTimeout = window.setTimeout(
      () => setPageLoaded(true),
      MAXIMUM_LOADING_DURATION,
    );
    const handlePageLoad = () => setPageLoaded(true);
    const handlePageStateChange = () => {
      if (document.readyState === "complete") handlePageLoad();
    };

    if (document.readyState === "complete") {
      handlePageLoad();
    } else {
      window.addEventListener("load", handlePageLoad, { once: true });
      document.addEventListener("readystatechange", handlePageStateChange);
    }

    return () => {
      window.clearTimeout(minimumDurationTimeout);
      window.clearTimeout(maximumDurationTimeout);
      window.removeEventListener("load", handlePageLoad);
      document.removeEventListener("readystatechange", handlePageStateChange);
    };
  }, []);

  useIsomorphicLayoutEffect(() => {
    if (!isLoading) return;

    const { body, documentElement } = document;
    // The pre-hydration script in the root layout has already sealed the page
    // and saved the previous values on these attributes, so restore those; if
    // it has not run, fall back to the current inline styles.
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
    // Keep the scrollbar gutter reserved so the page behind the screen does
    // not jump sideways when the scrollbar disappears, and reappears.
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
          className="fixed inset-0 z-[100] touch-none overflow-hidden overscroll-none bg-background"
        >
          <span className="sr-only">Loading the site</span>
          <LoadingScreen />
        </output>
      )}
    </>
  );
}
