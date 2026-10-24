"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const LOGO_SIZE = 100;
const LOGO_GAP = 40;
const ROW_GAP = 96;
const BASE_DURATION = 60;

const LoadingScreen = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [layout, setLayout] = useState({ rows: 8, logosPerTrack: 32 });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;

      const { width, height } = entry.contentRect;

      setLayout({
        rows: Math.ceil(height / (LOGO_SIZE + ROW_GAP)) + 2,
        logosPerTrack: Math.ceil(width / (LOGO_SIZE + LOGO_GAP)) + 2,
      });
    });

    resizeObserver.observe(container);
    return () => resizeObserver.disconnect();
  }, []);

  const rows = Array.from({ length: layout.rows }, (_, row) => {
    const logoIds = Array.from(
      { length: layout.logosPerTrack },
      (_, logo) => `logo-${logo}`,
    );
    const track = [
      ...logoIds.map((logo) => `${logo}-first`),
      ...logoIds.map((logo) => `${logo}-second`),
    ];
    const reversed = row % 2 === 1;
    const duration = BASE_DURATION + (row % 5) * 8;

    return { id: `row-${row}`, track, reversed, duration };
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden opacity-80"
    >
      <div
        ref={containerRef}
        className="absolute left-1/2 top-1/2 h-[170%] w-[170%] -translate-x-1/2 -translate-y-1/2 -rotate-6 mask-[linear-gradient(to_bottom,transparent,black_14%,black_86%,transparent)]"
      >
        <div className="flex h-full flex-col justify-between gap-24 mask-[linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] opacity-[0.55]">
          {rows.map(({ id, track, reversed, duration }) => (
            <div
              key={id}
              className="marquee-row flex w-max"
              style={{
                animationName: reversed ? "marquee-right" : "marquee-left",
                animationDuration: `${duration}s`,
              }}
            >
              {track.map((logoId) => (
                <Image
                  key={logoId}
                  src="/logo.avif"
                  alt=""
                  width={LOGO_SIZE}
                  height={LOGO_SIZE}
                  sizes={`${LOGO_SIZE}px`}
                  loading="eager"
                  preload={id === "row-0" && logoId === "logo-0-first"}
                  className="mr-10 h-28 w-28 shrink-0 object-contain"
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;
