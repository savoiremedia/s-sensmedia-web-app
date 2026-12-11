"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Search } from "lucide-react";
import Image from "next/image";
import { DoodleLayer, PlusGrid } from "@/app/(website)/_components/Doodles";
import {
  ORGANIC_PLACEHOLDER,
  SEM_QUERY,
  SPONSORED_RESULTS,
} from "@/lib/constant/search-engine-marketing";
import WorksheetHead from "./WorksheetHead";

const EASE = [0.22, 1, 0.36, 1] as const;

function Tape({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 200 60"
      className={`pointer-events-none absolute z-10 h-auto w-28 ${className ?? ""}`}
    >
      <path
        d="M6 2 L194 0 L198 8 L192 15 L199 23 L193 31 L198 39 L192 47 L197 54 L194 60
           L8 60 L3 52 L9 45 L2 37 L8 29 L2 21 L9 13 L3 7 Z"
        fill="#FFD84D"
        stroke="#B8920F"
        strokeOpacity="0.35"
        strokeWidth="1"
      />

      <path d="M12 9 L188 7 L188 15 L12 17 Z" fill="#fff" fillOpacity="0.25" />
    </svg>
  );
}

export type SearchResultsData = {
  headTitle: string;
  headSupport: string;
  query: typeof SEM_QUERY;
  resultCount: string;
  results: typeof SPONSORED_RESULTS;
  placeholder: typeof ORGANIC_PLACEHOLDER;
  sponsoredBadge: string;
  sponsoredInitial: string;
  positionBadge: string;
  organicInitial: string;
  organicBadge: string;
  sticker: string;
  urlPrefix: string;
  queryLabel: string;
  statsLabel: string;
};

export const DEFAULT_DATA: SearchResultsData = {
  headTitle: "Be the first name they see",
  headSupport:
    "When someone types a query with buying intent, there are two kinds of result. We work on the one at the very top - and on making the click worth paying for. The best company in Ambernath for search engine marketing.",
  query: SEM_QUERY,
  resultCount: "About 14,300 results (0.38 seconds)",
  results: SPONSORED_RESULTS,
  placeholder: ORGANIC_PLACEHOLDER,
  sponsoredBadge: "Sponsored",
  sponsoredInitial: "y",
  positionBadge: "Position 01",
  organicInitial: "d",
  organicBadge: "Not seen",
  sticker: "The click you’re buying",
  urlPrefix: "google.com/search?q=",
  queryLabel: "query —",
  statsLabel: "14,300 results · 0.38 seconds",
};

export default function SearchResults({
  data = DEFAULT_DATA,
}: {
  data?: SearchResultsData;
}) {
  const {
    headTitle,
    headSupport,
    query,
    resultCount,
    results,
    placeholder,
    sponsoredBadge,
    sponsoredInitial,
    positionBadge,
    organicInitial,
    organicBadge,
    sticker,
    urlPrefix,
    queryLabel,
    statsLabel,
  } = data;
  const reduced = useReducedMotion();

  return (
    <section
      className="relative  border-t py-20 md:px-10 md:py-24"
      aria-label="Search results"
    >
      <DoodleLayer>
        <PlusGrid className="absolute bottom-12 left-[3%] hidden size-12 text-[#132B3F]/12 xl:block" />
      </DoodleLayer>

      <WorksheetHead data={{ title: headTitle, support: headSupport }} />

      <div className="relative mx-auto mt-16 ">
        <motion.div
          initial={
            reduced
              ? { opacity: 1, y: 0, rotate: 0 }
              : { opacity: 0, y: 48, rotate: 3.5 }
          }
          whileInView={{ opacity: 1, y: 0, rotate: 0 }}
          viewport={{ once: true, margin: "0px 0px -12% 0px" }}
          transition={{ duration: 0.9, ease: EASE }}
          className="relative"
        >
          <Tape className="-top-6 -left-5 sm:left-8 -rotate-3 bg-white" />
          <Tape className="-top-6 -right-5 sm:right-10 rotate-2" />

          <div className="relative rounded-sm border border-[#132B3F]/15 bg-white shadow-[0_40px_90px_-50px_rgba(19,43,63,0.55)]">
            <div className="flex items-center gap-2.5 border-b border-[#132B3F]/10 px-4 py-2.5">
              <span aria-hidden="true" className="flex shrink-0 gap-1.5">
                {[0, 1, 2].map((dot) => (
                  <span
                    key={dot}
                    className="size-1.5 rounded-full bg-[#132B3F]/25"
                  />
                ))}
              </span>
              <span className="min-w-0 flex-1 truncate font-mono text-[11px] text-[#132B3F]/55">
                {urlPrefix}
                {query}
              </span>
            </div>

            <div className="px-5 py-6 md:px-9 md:py-8">
              <div className="flex items-center gap-3 rounded-sm border border-[#132B3F]/20 bg-[#FFF4DE]/40 px-4 py-2.5">
                <Search
                  aria-hidden="true"
                  className="size-4 shrink-0 text-[#132B3F]/60"
                />
                <span className="truncate text-sm md:text-base font-medium text-[#132B3F]">
                  {query}
                </span>
              </div>

              <p className="mt-4 font-mono text-[11px] text-[#132B3F]/60">
                {resultCount}
              </p>

              <div role="list" className="mt-5">
                {results.map((result, index) => (
                  <motion.article
                    key={result.displayUrl}
                    role="listitem"
                    initial={reduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                    transition={
                      reduced
                        ? { duration: 0 }
                        : {
                            duration: 0.6,
                            delay: 0.5 + index * 0.12,
                            ease: EASE,
                          }
                    }
                    className={`relative flex gap-4 border-b border-[#132B3F]/10 py-5 ${
                      index === 0 ? "bg-[#FFF4DE]/60 pr-3 pl-4" : ""
                    }`}
                  >
                    {index === 0 && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-y-3 left-0 w-1 bg-[#FF8A5C]"
                      />
                    )}
                    {index === 0 && (
                      <motion.span
                        aria-hidden="true"
                        initial={reduced ? { scaleX: 1 } : { scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={
                          reduced
                            ? { duration: 0 }
                            : { duration: 0.7, delay: 1.0, ease: EASE }
                        }
                        className="absolute bottom-0 left-0 h-1 w-56 origin-left bg-[#FF8A5C]"
                      />
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="flex size-5 shrink-0 items-center justify-center rounded-full border border-[#132B3F]/20 text-[10px] font-semibold text-[#132B3F]/70">
                          {sponsoredInitial}
                        </span>
                        <span className="truncate font-mono text-[11px] text-[#132B3F]/60">
                          {result.displayUrl}
                        </span>
                        <span className="shrink-0 rounded-sm border border-[#132B3F]/20 px-1.5 py-0.5 font-mono text-[10px] text-[#132B3F]/60">
                          {sponsoredBadge}
                        </span>
                        {index === 0 && (
                          <span className="shrink-0 font-mono text-[10px] font-bold tracking-[0.1em] text-[#C2521F] uppercase">
                            {positionBadge}
                          </span>
                        )}
                      </div>
                      <p className="mt-1.5 text-[1.0625rem] leading-snug font-bold text-[#132B3F] md:text-lg">
                        {result.headline}
                      </p>
                      <p className="mt-1 max-w-[62ch] text-sm leading-relaxed text-[#132B3F]/70">
                        {result.description}
                      </p>
                      {result.sitelinks ? (
                        <div className="mt-2.5 flex flex-wrap gap-x-5 gap-y-1 font-mono text-[11px] text-[#132B3F]/55">
                          {result.sitelinks.map((sitelink) => (
                            <span key={sitelink}>{sitelink}</span>
                          ))}
                        </div>
                      ) : null}
                    </div>
                    {result.image ? (
                      <div className="relative hidden aspect-4/3 w-28 shrink-0 overflow-hidden rounded-sm border border-[#132B3F]/15 bg-[#FFF4DE] sm:block md:w-36">
                        <Image
                          src={result.image.src}
                          alt={result.image.alt}
                          fill
                          sizes="144px"
                          className="object-cover"
                        />
                      </div>
                    ) : null}
                  </motion.article>
                ))}

                <motion.article
                  role="listitem"
                  initial={reduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 0.55, y: 0 }}
                  viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                  transition={
                    reduced
                      ? { duration: 0 }
                      : { duration: 0.6, delay: 0.74, ease: EASE }
                  }
                  className="relative flex gap-4 border-b border-[#132B3F]/10 py-5"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="flex size-5 shrink-0 items-center justify-center rounded-full border border-[#132B3F]/20 text-[10px] font-semibold text-[#132B3F]/50">
                        {organicInitial}
                      </span>
                      <span className="truncate font-mono text-[11px] text-[#132B3F]/50">
                        {placeholder.displayUrl}
                      </span>
                      <span className="shrink-0 border-b border-dashed border-[#132B3F]/40 pb-px font-mono text-[10px] tracking-[0.08em] text-[#132B3F]/50 uppercase">
                        {organicBadge}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[1.0625rem] leading-snug font-bold text-[#132B3F]/80">
                      {placeholder.headline}
                    </p>
                    <p className="mt-1 max-w-[62ch] text-sm leading-relaxed text-[#132B3F]/60">
                      {placeholder.description}
                    </p>
                  </div>
                </motion.article>
              </div>
            </div>
          </div>

          <motion.span
            initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={
              reduced
                ? { duration: 0 }
                : { duration: 0.4, delay: 0.9, ease: EASE }
            }
            className="absolute -right-3 -bottom-4 z-10 rotate-3 rounded-sm border-2 border-[#132B3F] bg-[#FFD84D] px-3 py-1.5 font-mono text-[10px] font-bold tracking-[0.14em] text-[#132B3F] uppercase shadow-lg"
          >
            {sticker}
          </motion.span>
        </motion.div>
      </div>

      <div className="mt-10 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t border-[#132B3F]/15 pt-4">
        <span className="font-mono text-[11px] text-[#132B3F]/65">
          {queryLabel} {query}
        </span>
        <span className="font-mono text-[11px] text-[#132B3F]/65">
          {statsLabel}
        </span>
      </div>
    </section>
  );
}
