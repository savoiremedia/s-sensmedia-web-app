import HeroBackdrop from "@/components/HeroBackdrop";
import Reveal from "@/components/Reveal";

export default function WorkHeader({
  title,
  lede,
  countLabel,
  metaLabel,
}: {
  title: string;
  lede: string;
  /** e.g. "14 projects" */
  countLabel: string;
  /** Right side of the rule, e.g. "Across 12 service lines" */
  metaLabel: string;
}) {
  return (
    <header className="relative isolate text-center">
      <HeroBackdrop accent />
      <div className="relative">
        <Reveal y={20}>
          <h1 className="relative inline-block text-[clamp(2.1rem,5vw,3.5rem)] leading-[1.05] font-semibold tracking-tight text-balance">
            {title}
            {/* Hand-drawn underline - the one flourish on the portfolio pages. */}
            <svg
              aria-hidden="true"
              viewBox="0 0 200 14"
              preserveAspectRatio="none"
              className="absolute bottom-[-0.55rem] left-1/2 h-3 w-[min(78%,22rem)] -translate-x-1/2 text-primary"
            >
              <path
                d="M5 8.5C42 4 86 2.2 126 4.6c25 1.5 49 4.1 69 7"
                fill="none"
                stroke="currentColor"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              <path
                d="M18 11.5C55 7.8 100 6.4 138 8.4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                opacity="0.5"
              />
            </svg>
          </h1>
        </Reveal>

        <Reveal delay={0.08}>
          <p className="mx-auto mt-6 max-w-[58ch] leading-relaxed text-muted-foreground">
            {lede}
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-t border-border pt-4 text-xs text-muted-foreground">
            <p className="tabular-nums">{countLabel}</p>
            <p>{metaLabel}</p>
          </div>
        </Reveal>
      </div>
    </header>
  );
}
