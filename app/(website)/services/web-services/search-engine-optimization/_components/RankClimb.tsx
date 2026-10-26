import CountUp from "@/app/(website)/_components/CountUp";
import Reveal from "@/components/Reveal";
import { RANK_CLIMB } from "@/lib/constant/search-engine-optimization";
import { cn } from "@/lib/utils";

export default function RankClimb() {
  return (
    <section className="border-t py-16 md:px-10 md:py-20">
      <Reveal>
        <div className="grid gap-6 md:grid-cols-2 md:items-end md:gap-12">
          <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight">
            What the first eight months tend to look like
          </h2>
          <p className="max-w-lg leading-relaxed text-muted-foreground">
            SEO is a curve, not a switch. Nothing much happens in month one -
            then the work starts compounding, and it keeps going after you stop
            paying anyone.
          </p>
        </div>

        <ol className="mt-12 border-l border-border pl-6 md:pl-10">
          {RANK_CLIMB.map(({ month, position, note }, index) => {
            const reachedTop = position === "1";
            return (
              <li
                key={month}
                className={cn(
                  "relative flex flex-wrap items-baseline gap-x-5 gap-y-2 py-6 md:gap-x-8",
                  index < RANK_CLIMB.length - 1 && "border-b border-border",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute -left-6 size-2.5 -translate-x-1/2 rounded-full md:-left-10",
                    reachedTop ? "bg-foreground" : "bg-border",
                  )}
                />
                <span className="w-20 shrink-0 text-sm text-muted-foreground">
                  {month}
                </span>
                <span
                  className={cn(
                    "text-[clamp(2.5rem,6vw,4rem)] leading-none font-semibold tracking-tight tabular-nums",
                    reachedTop ? "text-foreground" : "text-muted-foreground/50",
                  )}
                >
                  <CountUp value={position} duration={2} />
                </span>
                <span className="min-w-0 flex-1 text-sm leading-relaxed text-muted-foreground md:text-base">
                  {note}
                </span>
              </li>
            );
          })}
        </ol>

        <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted-foreground">
          Illustrative, not a client report. Where you start and how fast you
          move depends on the site, the market and how much there is to fix
          first.
        </p>
      </Reveal>
    </section>
  );
}
