import { cn } from "@/lib/utils";

type HeroBackdropProps = {
  tone?: "neutral" | "primary" | "light";
  accent?: boolean;
  fade?: boolean;
  stack?: "back" | "flow";
  size?: "sm" | "md";
  className?: string;
};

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
