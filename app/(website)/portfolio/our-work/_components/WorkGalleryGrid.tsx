"use client";

import {
  type AnimationPlaybackControls,
  animate,
  type MotionValue,
  motion,
  useAnimationFrame,
  useInView,
  useIsomorphicLayoutEffect,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";
import { Move, Pause, Play } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import WorkTile, { type GalleryProject } from "./WorkTile";

const GAP = 16;
const VISIBLE_COLUMNS = 3;
const BLOCK_COLUMNS = 5;
const TILE_RATIO = 1.25;
const BLOCKS_X = 2;
const BLOCKS_Y = 2;
const REAL_BLOCK = BLOCKS_X + 1;
const MIN_PAN_ITEMS = 9;
const DRAG_THRESHOLD = 6;
const POWER = 0.35;
const DRIFT_X = -32;
const DRIFT_Y = -18;
const HINT_TIMEOUT = 7000;

function wrapOffset(value: number, period: number) {
  return (((value % period) + period) % period) - period;
}

function glide(
  value: MotionValue<number>,
  period: number,
  velocity: number,
): AnimationPlaybackControls | null {
  value.set(wrapOffset(value.get(), period));

  if (Math.abs(velocity) < 40) return null;

  return animate(value, value.get() + velocity * POWER, {
    type: "inertia",
    velocity,
    power: POWER,
    timeConstant: 350,
    restDelta: 0.5,
    onUpdate: (latest) => value.set(wrapOffset(latest, period)),
  });
}

function stepPan(
  value: MotionValue<number>,
  delta: number,
  period: number,
): AnimationPlaybackControls | null {
  if (!delta) return null;

  return animate(value, value.get() + delta, {
    type: "spring",
    stiffness: 300,
    damping: 34,
    restDelta: 0.5,
    onUpdate: (latest) => value.set(wrapOffset(latest, period)),
  });
}

type Size = { width: number; height: number };

export default function WorkGalleryGrid({
  projects,
}: {
  projects: GalleryProject[];
}) {
  const prefersReducedMotion = useReducedMotion();
  const [canPan, setCanPan] = useState(false);

  useEffect(() => {
    const pointer = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (min-width: 1024px)",
    );
    const update = () => {
      setCanPan(
        pointer.matches &&
          !prefersReducedMotion &&
          projects.length >= MIN_PAN_ITEMS,
      );
    };

    update();
    pointer.addEventListener("change", update);
    return () => pointer.removeEventListener("change", update);
  }, [prefersReducedMotion, projects.length]);

  if (!canPan) {
    return (
      <StaticGrid
        projects={projects}
        windowed={projects.length >= MIN_PAN_ITEMS}
      />
    );
  }

  return <PanGallery projects={projects} />;
}

function StaticGrid({
  projects,
  windowed,
}: {
  projects: GalleryProject[];
  windowed: boolean;
}) {
  return (
    <div
      className={cn(
        windowed &&
          "fine-pointer:aspect-[3/2] fine-pointer:overflow-y-auto fine-pointer:rounded-4xl fine-pointer:border fine-pointer:border-border fine-pointer:bg-muted/20 [scrollbar-width:thin]",
      )}
    >
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
        {projects.map((project) => (
          <li key={project.slug} className="aspect-4/5">
            <WorkTile project={project} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function PanGallery({ projects }: { projects: GalleryProject[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<Size | null>(null);
  const [autoPlay, setAutoPlay] = useState(true);

  useIsomorphicLayoutEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    const measure = () => {
      const width = element.clientWidth;
      const height = element.clientHeight;
      if (width <= 0 || height <= 0) return;

      setSize((previous) =>
        previous?.width === width && previous.height === height
          ? previous
          : { width, height },
      );
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative aspect-[3/2] w-full overflow-hidden rounded-4xl border border-border bg-muted/20"
    >
      {size ? (
        <PanPlane projects={projects} size={size} autoPlay={autoPlay} />
      ) : null}

      <button
        type="button"
        onClick={() => setAutoPlay((playing) => !playing)}
        aria-pressed={autoPlay}
        className="absolute top-3 right-3 z-20 flex size-8 items-center justify-center rounded-full border border-border bg-background/85 text-muted-foreground opacity-70 shadow-sm backdrop-blur transition hover:text-foreground hover:opacity-100 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
      >
        {autoPlay ? (
          <Pause aria-hidden="true" className="size-3.5" />
        ) : (
          <Play aria-hidden="true" className="size-3.5" />
        )}
        <span className="sr-only">Auto-pan the gallery</span>
      </button>
    </div>
  );
}

type DragState = {
  startX: number;
  startY: number;
  originX: number;
  originY: number;
  lastX: number;
  lastY: number;
  lastTime: number;
  velocityX: number;
  velocityY: number;
  moved: boolean;
};

function PanPlane({
  projects,
  size,
  autoPlay,
}: {
  projects: GalleryProject[];
  size: Size;
  autoPlay: boolean;
}) {
  const regionRef = useRef<HTMLElement>(null);
  const dragRef = useRef<DragState | null>(null);
  const cardFocusRef = useRef(false);
  const suppressClickRef = useRef(false);
  const cleanupRef = useRef<(() => void) | null>(null);
  const xAnimationRef = useRef<AnimationPlaybackControls | null>(null);
  const yAnimationRef = useRef<AnimationPlaybackControls | null>(null);
  const [hasDragged, setHasDragged] = useState(false);
  const [hintExpired, setHintExpired] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);
  const inView = useInView(regionRef, { amount: 0.15 });

  const tileWidth =
    (size.width - GAP * (VISIBLE_COLUMNS - 1)) / VISIBLE_COLUMNS;
  const tileHeight = tileWidth * TILE_RATIO;
  const rows = Math.max(1, Math.ceil(projects.length / BLOCK_COLUMNS));
  const periodX = BLOCK_COLUMNS * (tileWidth + GAP);
  const periodY = rows * (tileHeight + GAP);
  const blockWidth = periodX - GAP;
  const blockHeight = periodY - GAP;
  const planeWidth = BLOCKS_X * blockWidth + (BLOCKS_X - 1) * GAP;
  const planeHeight = BLOCKS_Y * blockHeight + (BLOCKS_Y - 1) * GAP;
  /** Offsets past these leave the window uncovered. */
  const minX = size.width - planeWidth;
  const minY = size.height - planeHeight;

  /**
   * Wrapping is invisible while the plane drifts, but it would slide the card
   * the user is tabbing through out of the window and leave an aria-hidden
   * clone in its place. While a card holds focus, stay put inside the coverage
   * limits instead; the drift re-wraps as soon as focus leaves.
   */
  const commit = (value: number, period: number, limit: number) =>
    cardFocusRef.current
      ? Math.min(0, Math.max(limit, value))
      : wrapOffset(value, period);

  const x = useMotionValue(-periodX);
  const y = useMotionValue(-periodY);

  useIsomorphicLayoutEffect(() => {
    xAnimationRef.current?.stop();
    yAnimationRef.current?.stop();
    xAnimationRef.current = null;
    yAnimationRef.current = null;
    x.set(-periodX);
    y.set(-periodY);
  }, [periodX, periodY, x, y]);

  useEffect(() => () => cleanupRef.current?.(), []);

  useEffect(() => {
    const timer = window.setTimeout(() => setHintExpired(true), HINT_TIMEOUT);
    return () => window.clearTimeout(timer);
  }, []);

  useAnimationFrame((_, delta) => {
    if (!autoPlay || !inView || hovering || focused) return;
    if (dragRef.current) return;
    if (
      xAnimationRef.current?.state === "running" ||
      yAnimationRef.current?.state === "running"
    ) {
      return;
    }

    const step = Math.min(delta, 64) / 1000;
    x.set(wrapOffset(x.get() + DRIFT_X * step, periodX));
    y.set(wrapOffset(y.get() + DRIFT_Y * step, periodY));
  });

  const padded = useMemo(() => {
    const total = rows * BLOCK_COLUMNS;
    return Array.from(
      { length: total },
      (_, index) => projects[index % projects.length],
    );
  }, [projects, rows]);

  const blocks = useMemo(() => {
    return Array.from({ length: BLOCKS_X * BLOCKS_Y }, (_, block) => ({
      key: `block-${block}`,
      tiles: padded.map((project, index) => ({
        key: `${block}-${index}`,
        project,
        clone: block !== REAL_BLOCK || index >= projects.length,
      })),
    }));
  }, [padded, projects.length]);

  const stopAnimations = () => {
    xAnimationRef.current?.stop();
    yAnimationRef.current?.stop();
    xAnimationRef.current = null;
    yAnimationRef.current = null;
  };

  const bringIntoView = (element: HTMLElement) => {
    const region = regionRef.current;
    if (!region) return;

    const bounds = region.getBoundingClientRect();
    const card = element.getBoundingClientRect();
    const padding = 20;

    let dx = 0;
    let dy = 0;

    if (card.left < bounds.left + padding) {
      dx = bounds.left + padding - card.left;
    } else if (card.right > bounds.right - padding) {
      dx = bounds.right - padding - card.right;
    }

    if (card.top < bounds.top + padding) {
      dy = bounds.top + padding - card.top;
    } else if (card.bottom > bounds.bottom - padding) {
      dy = bounds.bottom - padding - card.bottom;
    }

    if (!dx && !dy) return;

    stopAnimations();

    if (dx) {
      xAnimationRef.current = animate(x, x.get() + dx, {
        type: "spring",
        stiffness: 280,
        damping: 32,
        restDelta: 0.5,
        onUpdate: (latest) => x.set(commit(latest, periodX, minX)),
      });
    }

    if (dy) {
      yAnimationRef.current = animate(y, y.get() + dy, {
        type: "spring",
        stiffness: 280,
        damping: 32,
        restDelta: 0.5,
        onUpdate: (latest) => y.set(commit(latest, periodY, minY)),
      });
    }
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLElement>) => {
    if (event.button !== 0 || event.pointerType === "touch") return;

    // A drag needs the wrapping offsets; a card focused by the mousedown must
    // not pin the plane in place.
    cardFocusRef.current = false;

    stopAnimations();
    suppressClickRef.current = false;
    dragRef.current = {
      startX: event.clientX,
      startY: event.clientY,
      originX: x.get(),
      originY: y.get(),
      lastX: event.clientX,
      lastY: event.clientY,
      lastTime: performance.now(),
      velocityX: 0,
      velocityY: 0,
      moved: false,
    };

    const handleMove = (moveEvent: PointerEvent) => {
      const state = dragRef.current;
      if (!state) return;

      const dx = moveEvent.clientX - state.startX;
      const dy = moveEvent.clientY - state.startY;

      if (!state.moved) {
        if (Math.hypot(dx, dy) < DRAG_THRESHOLD) return;

        state.moved = true;
        state.lastX = moveEvent.clientX;
        state.lastY = moveEvent.clientY;
        state.lastTime = performance.now();
        setHasDragged(true);
      }

      const now = performance.now();
      const elapsed = now - state.lastTime;

      if (elapsed > 0) {
        const velocityX = ((moveEvent.clientX - state.lastX) / elapsed) * 1000;
        const velocityY = ((moveEvent.clientY - state.lastY) / elapsed) * 1000;
        // Smooth the fling, but drop momentum if the pointer paused.
        const blend = elapsed > 64 ? 1 : 0.35;
        state.velocityX += (velocityX - state.velocityX) * blend;
        state.velocityY += (velocityY - state.velocityY) * blend;
      }

      state.lastX = moveEvent.clientX;
      state.lastY = moveEvent.clientY;
      state.lastTime = now;

      x.set(wrapOffset(state.originX + dx, periodX));
      y.set(wrapOffset(state.originY + dy, periodY));
    };

    const finish = () => {
      const state = dragRef.current;
      dragRef.current = null;
      cleanupRef.current?.();

      if (!state?.moved) return;

      suppressClickRef.current = true;

      xAnimationRef.current = glide(x, periodX, state.velocityX);
      yAnimationRef.current = glide(y, periodY, state.velocityY);
    };

    cleanupRef.current?.();
    window.addEventListener("pointermove", handleMove);
    window.addEventListener("pointerup", finish);
    window.addEventListener("pointercancel", finish);
    cleanupRef.current = () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerup", finish);
      window.removeEventListener("pointercancel", finish);
      cleanupRef.current = null;
    };
  };

  const handleClickCapture = (event: React.MouseEvent<HTMLElement>) => {
    if (event.detail === 0 || !suppressClickRef.current) return;

    suppressClickRef.current = false;
    event.preventDefault();
    event.stopPropagation();
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.target !== event.currentTarget) return;

    switch (event.key) {
      case "ArrowLeft":
        event.preventDefault();
        xAnimationRef.current = stepPan(x, tileWidth + GAP, periodX);
        break;
      case "ArrowRight":
        event.preventDefault();
        xAnimationRef.current = stepPan(x, -(tileWidth + GAP), periodX);
        break;
      case "ArrowUp":
        event.preventDefault();
        yAnimationRef.current = stepPan(y, tileHeight + GAP, periodY);
        break;
      case "ArrowDown":
        event.preventDefault();
        yAnimationRef.current = stepPan(y, -(tileHeight + GAP), periodY);
        break;
      case "Home":
        event.preventDefault();
        stopAnimations();
        x.set(-periodX);
        y.set(-periodY);
        break;
      default:
        break;
    }
  };

  const handleFocus = (event: React.FocusEvent<HTMLElement>) => {
    const target = event.target;
    // A mouse drag focuses the card it started on. Only keyboard focus should
    // hold the drift, otherwise one drag would stop the motion for good.
    setFocused(target instanceof Element && target.matches(":focus-visible"));

    // Tabbing to a card outside the window makes the browser scroll the window
    // itself. Fold that scroll into the plane offset, so the transform stays in
    // charge and the next wrap starts from the right place.
    const viewport = regionRef.current?.parentElement;
    if (viewport && (viewport.scrollLeft || viewport.scrollTop)) {
      const scrolledX = viewport.scrollLeft;
      const scrolledY = viewport.scrollTop;
      viewport.scrollLeft = 0;
      viewport.scrollTop = 0;
      x.set(commit(x.get() - scrolledX, periodX, minX));
      y.set(commit(y.get() - scrolledY, periodY, minY));
    }

    if (
      target instanceof HTMLAnchorElement &&
      target.getAttribute("aria-hidden") !== "true"
    ) {
      cardFocusRef.current = true;
      // Measure on the next frame: the fold above only lands in the DOM then,
      // and measuring now reads the old geometry and pans the card back out.
      requestAnimationFrame(() => {
        if (document.activeElement === target) bringIntoView(target);
      });
    }
  };

  const handleBlur = (event: React.FocusEvent<HTMLElement>) => {
    if (event.currentTarget.contains(event.relatedTarget as Node | null))
      return;

    cardFocusRef.current = false;
    setFocused(false);
  };

  return (
    <section
      ref={regionRef}
      aria-label="Project gallery"
      aria-describedby="work-gallery-help"
      // biome-ignore lint/a11y/noNoninteractiveTabindex: focusable so keyboard users can pan with the arrow keys
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onPointerDown={handlePointerDown}
      onPointerEnter={() => setHovering(true)}
      onPointerLeave={() => setHovering(false)}
      onClickCapture={handleClickCapture}
      onFocus={handleFocus}
      onBlur={handleBlur}
      className="relative h-full w-full cursor-grab select-none outline-none active:cursor-grabbing focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset [&_a]:[cursor:inherit]"
    >
      <motion.div
        className="absolute top-0 left-0 grid will-change-transform"
        style={{
          x,
          y,
          gridTemplateColumns: `repeat(${BLOCKS_X}, ${blockWidth}px)`,
          gap: GAP,
        }}
      >
        {blocks.map((block) => (
          <div
            key={block.key}
            className="grid"
            style={{
              gridTemplateColumns: `repeat(${BLOCK_COLUMNS}, ${tileWidth}px)`,
              gap: GAP,
            }}
          >
            {block.tiles.map((tile) => (
              <div
                key={tile.key}
                style={{ width: tileWidth, height: tileHeight }}
                className="relative"
              >
                {/* Only 14 unique files, so load them all rather than letting
                    cards pop in as they drift into the window. */}
                <WorkTile project={tile.project} clone={tile.clone} eager />
              </div>
            ))}
          </div>
        ))}
      </motion.div>

      <p id="work-gallery-help" className="sr-only">
        An automatically panning gallery. Drag to pan it yourself, use the arrow
        keys, or pause the motion with the auto-pan button. Tab through the
        projects and press Enter to open one.
      </p>

      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 rounded-full border border-border bg-background/90 px-3 py-1.5 text-xs font-medium whitespace-nowrap text-muted-foreground shadow-sm backdrop-blur transition-opacity duration-300",
          (hasDragged || hintExpired) && "opacity-0",
        )}
      >
        <Move className="size-3.5" />
        Drag to explore
      </span>
    </section>
  );
}
