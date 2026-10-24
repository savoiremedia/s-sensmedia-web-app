import { Fragment } from "react";
import Reveal from "@/components/Reveal";
import { AUCTION_CELLS } from "@/lib/constant/search-engine-marketing";
import { cn } from "@/lib/utils";

const OPERATORS = ["×", "="];

export default function AuctionFormula() {
  return (
    <section className="border-t py-16 md:px-10 md:py-20">
      <Reveal>
        <div className="grid gap-6 md:grid-cols-2 md:items-end md:gap-12">
          <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight">
            Every click is priced by a formula
          </h2>
          <p className="max-w-lg leading-relaxed text-muted-foreground">
            You don't win the top slot by paying the most. You win it by paying
            enough, for an ad that's relevant enough. That's the half we write.
          </p>
        </div>

        <div className="mt-12 grid gap-4 rounded-4xl border border-border bg-muted/20 p-3 sm:p-4 lg:grid-cols-[1fr_auto_1fr_auto_1fr] lg:gap-x-5 lg:gap-y-0 lg:p-6">
          {AUCTION_CELLS.map(({ term, caption, detail }, index) => {
            const isResult = index === AUCTION_CELLS.length - 1;

            return (
              <Fragment key={term}>
                <div
                  className={cn(
                    "flex flex-col rounded-3xl p-5 sm:p-6 lg:p-7",
                    isResult && "bg-foreground text-background",
                  )}
                >
                  <h3 className="text-[clamp(1.35rem,2.2vw,1.85rem)] leading-tight font-medium tracking-tight">
                    {term}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed font-medium">
                    {caption}
                  </p>
                  <p
                    className={cn(
                      "mt-4 text-sm leading-relaxed",
                      isResult ? "text-background/70" : "text-muted-foreground",
                    )}
                  >
                    {detail}
                  </p>
                </div>

                {OPERATORS[index] ? (
                  <span
                    aria-hidden="true"
                    className="flex items-center gap-4 self-start text-3xl leading-none text-muted-foreground lg:justify-center lg:pt-7 lg:text-4xl"
                  >
                    <span className="h-px flex-1 bg-border lg:hidden" />
                    {OPERATORS[index]}
                    <span className="h-px flex-1 bg-border lg:hidden" />
                  </span>
                ) : null}
              </Fragment>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}
