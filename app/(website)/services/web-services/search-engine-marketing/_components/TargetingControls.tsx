import { Minus } from "lucide-react";
import Reveal from "@/components/Reveal";
import {
  NEGATIVE_KEYWORDS,
  TARGET_CONTROLS,
} from "@/lib/constant/search-engine-marketing";
import { cn } from "@/lib/utils";

export default function TargetingControls() {
  return (
    <section className="border-t py-16 md:px-10 md:py-20">
      <Reveal>
        <div className="grid gap-6 md:grid-cols-2 md:items-end md:gap-12">
          <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight">
            You decide who's worth paying for
          </h2>
          <p className="max-w-xl leading-relaxed text-muted-foreground">
            Spend follows intent, not volume. Most of the savings we find come
            from the searches we turn off, not the ones we add.
          </p>
        </div>

        <div className="mt-12 overflow-hidden rounded-4xl border border-border bg-muted/20">
          {TARGET_CONTROLS.map(({ label, options, active }, index) => (
            <div
              key={label}
              className={cn(
                "flex flex-col gap-3 px-6 py-5 md:flex-row md:items-center md:justify-between md:gap-8 md:px-8",
                index > 0 && "border-t border-border",
              )}
            >
              <p className="shrink-0 text-sm font-medium md:w-40">{label}</p>
              <div className="flex flex-wrap gap-2">
                {options.map((option, optionIndex) => (
                  <span
                    key={option}
                    className={cn(
                      "rounded-full border px-3 py-1 text-xs font-medium ",
                      optionIndex === active
                        ? "border-foreground bg-foreground text-background"
                        : "border-border  text-muted-foreground",
                    )}
                  >
                    {option}
                  </span>
                ))}
              </div>
            </div>
          ))}

          <div className="border-t border-border bg-background px-6 py-5 md:px-8">
            <p className="flex items-center gap-2 text-sm font-medium italic">
              <Minus aria-hidden="true" className="size-4" />
              Never bill us for these
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {NEGATIVE_KEYWORDS.map((keyword) => (
                <span
                  key={keyword}
                  className="rounded-full border border-border border-b-4 border-l-4 px-3 py-1 text-xs text-muted-foreground line-through"
                >
                  {keyword}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
