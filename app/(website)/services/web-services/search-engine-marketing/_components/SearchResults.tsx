import { Search } from "lucide-react";
import Image from "next/image";
import BrowserFrame from "@/components/BrowserFrame";
import Reveal from "@/components/Reveal";
import {
  ORGANIC_PLACEHOLDER,
  SEM_QUERY,
  SPONSORED_RESULTS,
} from "@/lib/constant/search-engine-marketing";

export default function SearchResults() {
  return (
    <section className="border-t py-16 md:px-10 md:py-20">
      <Reveal>
        <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight">
          Be the first name they see
        </h2>
        <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
          When someone types a query with buying intent, there are two kinds of
          result. We work on the one at the very top - and on making the click
          worth paying for.
        </p>

        <BrowserFrame
          url={`https://www.google.com/search?q=${encodeURIComponent(SEM_QUERY)}`}
          className="mt-10"
        >
          <div className="px-5 py-6 md:px-10 md:py-8">
            <div className="flex items-center gap-3 rounded-full border border-border bg-muted/40 px-4 py-2.5 md:px-5 md:py-3">
              <Search aria-hidden="true" className="size-4 shrink-0" />
              <span className="truncate text-sm md:text-base">{SEM_QUERY}</span>
            </div>

            <p className="mt-4 text-xs text-muted-foreground">
              About 14,300 results (0.38 seconds)
            </p>

            <ul className="mt-5 divide-y divide-border">
              {SPONSORED_RESULTS.map((result) => (
                <li key={result.displayUrl} className="flex gap-4 py-5">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="flex size-5 shrink-0 items-center justify-center rounded-full border border-border text-[10px] font-medium">
                        y
                      </span>
                      <span className="truncate text-xs text-muted-foreground">
                        {result.displayUrl}
                      </span>
                      <span className="shrink-0 rounded-full border border-border px-1.5 py-0.5 text-[10px] font-medium tracking-wide">
                        Sponsored
                      </span>
                    </div>
                    <p className="mt-1.5 text-base leading-snug font-medium text-foreground md:text-lg">
                      {result.headline}
                    </p>
                    <p className="mt-1 max-w-[62ch] text-sm leading-relaxed text-muted-foreground">
                      {result.description}
                    </p>
                    {result.sitelinks ? (
                      <div className="mt-2.5 flex flex-wrap gap-x-5 gap-y-1 text-xs text-muted-foreground">
                        {result.sitelinks.map((sitelink) => (
                          <span key={sitelink}>{sitelink}</span>
                        ))}
                      </div>
                    ) : null}
                  </div>
                  {result.image ? (
                    <div className="relative hidden aspect-4/3 w-28 shrink-0 overflow-hidden rounded-xl bg-muted sm:block md:w-36">
                      <Image
                        src={result.image.src}
                        alt={result.image.alt}
                        fill
                        sizes="144px"
                        className="object-cover"
                      />
                    </div>
                  ) : null}
                </li>
              ))}

              <li className="flex gap-4 py-5 opacity-70">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="flex size-5 shrink-0 items-center justify-center rounded-full border border-border text-[10px] font-medium">
                      d
                    </span>
                    <span className="truncate text-xs text-muted-foreground">
                      {ORGANIC_PLACEHOLDER.displayUrl}
                    </span>
                  </div>
                  <p className="mt-1.5 text-base leading-snug font-medium">
                    {ORGANIC_PLACEHOLDER.headline}
                  </p>
                  <p className="mt-1 max-w-[62ch] text-sm leading-relaxed text-muted-foreground">
                    {ORGANIC_PLACEHOLDER.description}
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </BrowserFrame>
      </Reveal>
    </section>
  );
}
