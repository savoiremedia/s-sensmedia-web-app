import { Search } from "lucide-react";
import Image from "next/image";
import BrowserFrame from "@/components/BrowserFrame";
import Reveal from "@/components/Reveal";
import {
  SEO_QUERY,
  SEO_RESULT_IMAGE,
  SERP_ROWS,
} from "@/lib/constant/search-engine-optimization";

export default function SearchResults() {
  return (
    <section className="border-t py-16 md:px-10 md:py-20">
      <Reveal>
        <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight">
          The result nobody has to know is bought
        </h2>
        <p className="mt-4 max-w-lg leading-relaxed text-muted-foreground">
          People scroll past the sponsored slots. They trust the first result
          that actually answers the question. Earning that position is slower
          than renting it, and a great deal cheaper over time.
        </p>

        <BrowserFrame
          url={`https://www.google.com/search?q=${encodeURIComponent(SEO_QUERY)}`}
          className="mt-10"
        >
          <div className="px-5 py-6 md:px-10 md:py-8">
            <div className="flex items-center gap-3 rounded-full border border-border bg-muted/40 px-4 py-2.5 md:px-5 md:py-3">
              <Search aria-hidden="true" className="size-4 shrink-0" />
              <span className="truncate text-sm md:text-base">{SEO_QUERY}</span>
            </div>

            <ul className="mt-6 divide-y divide-border">
              {SERP_ROWS.map(
                ({ position, displayUrl, headline, description, isClient }) => (
                  <li
                    key={displayUrl}
                    className="flex gap-4 py-5"
                    aria-current={isClient ? "true" : undefined}
                  >
                    <span
                      aria-hidden="true"
                      className="mt-1 flex size-6 shrink-0 items-center justify-center rounded-full border border-border text-[11px] font-medium tabular-nums"
                    >
                      {position}
                    </span>
                    <div className="min-w-0 flex-1">
                      <span className="block truncate text-xs text-muted-foreground">
                        {displayUrl}
                      </span>
                      <p
                        className={
                          isClient
                            ? "mt-1.5 text-base leading-snug font-medium text-foreground md:text-lg"
                            : "mt-1.5 text-base leading-snug font-medium md:text-lg"
                        }
                      >
                        {headline}
                      </p>
                      <p className="mt-1 max-w-[62ch] text-sm leading-relaxed text-muted-foreground">
                        {description}
                      </p>
                      {isClient ? (
                        <span className="mt-2.5 inline-block rounded-full bg-foreground px-2.5 py-0.5 text-[11px] font-medium text-background">
                          That's you
                        </span>
                      ) : null}
                    </div>
                    {isClient ? (
                      <div className="relative hidden aspect-4/3 w-28 shrink-0 overflow-hidden rounded-xl bg-muted sm:block md:w-36">
                        <Image
                          src={SEO_RESULT_IMAGE.src}
                          alt={SEO_RESULT_IMAGE.alt}
                          fill
                          sizes="144px"
                          className="object-cover"
                        />
                      </div>
                    ) : null}
                  </li>
                ),
              )}
            </ul>
          </div>
        </BrowserFrame>
      </Reveal>
    </section>
  );
}
