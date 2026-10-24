"use client";

import { useLenis } from "lenis/react";
import { type ReactNode, useEffect, useLayoutEffect, useState } from "react";
import LoadingScreen from "@/components/LoadingScreen";

const MINIMUM_LOADING_DURATION = 3000;

/**
 * The scroll lock must land in the same paint as the loading screen: after
 * hydration there is a stretch where the screen is visible but the regular
 * effect has not run, and the page is still freely scrollable in it.
 */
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
    const handlePageLoad = () => setPageLoaded(true);

    if (document.readyState === "complete") {
      handlePageLoad();
    } else {
      window.addEventListener("load", handlePageLoad, { once: true });
    }

    return () => {
      window.clearTimeout(minimumDurationTimeout);
      window.removeEventListener("load", handlePageLoad);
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
