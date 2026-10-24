import HeroBackdrop from "@/components/HeroBackdrop";
import Reveal from "@/components/Reveal";
import { formatBlogDate } from "@/lib/constant/blogs";

export default function BlogsHeader({
  total,
  latestDate,
}: {
  total: number;
  latestDate: string;
}) {
  return (
    <header className="relative isolate">
      <HeroBackdrop accent />
      <Reveal y={20}>
        <div className="relative grid gap-6 md:grid-cols-2 md:items-end md:gap-12">
          <h1 className="text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.06] font-semibold tracking-tight text-balance">
            Ideas we test, then write down.
          </h1>
          <p className="max-w-xl leading-relaxed text-muted-foreground">
            Search, social, creative and the numbers behind them - what we're
            learning on live accounts, written while it's still useful. No trend
            roundups.
          </p>
        </div>
      </Reveal>

      <Reveal delay={0.08}>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-t border-border pt-4 text-xs text-muted-foreground">
          <p className="tabular-nums">
            {total} {total === 1 ? "article" : "articles"}
          </p>
          <p className="tabular-nums">
            Most recent {formatBlogDate(latestDate)}
          </p>
        </div>
      </Reveal>
    </header>
  );
}
