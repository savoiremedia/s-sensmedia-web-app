import { cn } from "@/lib/utils";

type HeroBackdropProps = {
  /**
   * Dot colour: `neutral` uses the foreground, `primary` the brand blue,
   * `light` the background colour (for photo/dark heroes).
   */
  tone?: "neutral" | "primary" | "light";
  /** Extra brand-coloured cluster in the top-right corner. */
  accent?: boolean;
  /** Dissolve the field instead of ending on a hard edge. */
  fade?: boolean;
  /** `back` sits behind in-flow content (parent needs `isolate`), `flow`
      paints in DOM order - use it over layered backgrounds like photos. */
  stack?: "back" | "flow";
  size?: "sm" | "md";
  className?: string;
};

/**
 * The dotted layer shared by every hero section. Decorative only: it is
 * absolutely positioned, hidden from assistive tech, and never interactive.
 * The parent section should carry `relative isolate overflow-hidden`.
 */
export default function HeroBackdrop({
  tone = "neutral",
  accent = false,
  fade = true,
  stack = "back",
  size = "md",
  className,
}: HeroBackdropProps) {
  const base = cn(
    "hero-dots pointer-events-none absolute inset-0 select-none",
    stack === "back" && "-z-10",
    size === "sm" && "hero-dots--sm",
    className,
  );

  return (
    <>
      <div
        aria-hidden="true"
        className={cn(
          base,
          tone === "primary" && "hero-dots--primary",
          tone === "light" && "hero-dots--light",
          fade && "hero-dots--fade",
        )}
      />
      {accent ? (
        <div aria-hidden="true" className={cn(base, "hero-dots--accent")} />
      ) : null}
    </>
  );
}
