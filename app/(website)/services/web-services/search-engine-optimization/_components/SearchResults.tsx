"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Search } from "lucide-react";
import Image from "next/image";
import { DoodleLayer, Halftone } from "@/app/(website)/_components/Doodles";
import {
  SEO_QUERY,
  SEO_RESULT_IMAGE,
  SERP_ROWS,
} from "@/lib/constant/search-engine-optimization";
import { cn } from "@/lib/utils";
import LedgerHead from "./LedgerHead";

const EASE = [0.22, 1, 0.36, 1] as const;

export type SearchResultsData = {
  headTitle: string;
  headSupport: string;
  query: typeof SEO_QUERY;
  rows: typeof SERP_ROWS;
  resultImage: typeof SEO_RESULT_IMAGE;
  organicTag: string;
  urlPrefix: string;
  resultCount: string;
  earnedBadge: string;
  queryLabel: string;
  pageLabel: string;
};

export const DEFAULT_DATA: SearchResultsData = {
  headTitle: "The result nobody has to know is bought",
  headSupport:
    "People scroll past the sponsored slots. They trust the first result that actually answers the question. Earning that position is slower than renting it - and a great deal cheaper over time.",
  query: SEO_QUERY,
  rows: SERP_ROWS,
  resultImage: SEO_RESULT_IMAGE,
  organicTag: "organic",
  urlPrefix: "google.com/search?q=",
  resultCount: "About 8,420,000 results · page one shown",
  earnedBadge: "position 01 · earned, not rented",
  queryLabel: "query —",
  pageLabel: "page one · nothing on it is sponsored",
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
    rows,
    resultImage,
    organicTag,
    urlPrefix,
    resultCount,
    earnedBadge,
    queryLabel,
    pageLabel,
  } = data;
  const reduced = useReducedMotion();

  return (
    <section
      className="relative overflow-hidden border-t md:bg-[#EEF2E6] py-20 md:px-10 md:py-24"
      aria-label="The organic result"
    >
      <DoodleLayer>
        <Halftone className="absolute top-16 right-0 hidden size-16 text-[#16261B]/10 lg:block" />
      </DoodleLayer>

      <LedgerHead data={{ title: headTitle, support: headSupport }} />

      <div className="relative mx-auto mt-14  md:mt-16">
        <motion.div
          initial={reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -12% 0px" }}
          transition={{ duration: 0.85, ease: EASE }}
          className="relative"
        >
          <div className="relative rounded-xs border border-[#16261B]/15 bg-white shadow-[0_40px_90px_-55px_rgba(22,38,27,0.55)]">
            <div className="flex items-center gap-3 border-b border-[#16261B]/10 px-5 py-3">
              <span
                aria-hidden="true"
                className="size-1.5 shrink-0 rounded-full bg-[#2F7D46]"
              />
              <span className="truncate font-mono text-[11px] text-[#75857A]">
                {urlPrefix}
                {query.replaceAll(" ", "+")}
              </span>
              <span className="ml-auto hidden shrink-0 font-mono text-[10px] tracking-[0.14em] text-[#75857A] uppercase sm:block">
                {organicTag}
              </span>
            </div>

            <div className="px-5 py-6 md:px-9 md:py-8">
              <div className="flex items-center gap-3 border border-[#16261B]/20 bg-[#F5F8F0] px-4 py-2.5">
                <Search
                  aria-hidden="true"
                  className="size-4 shrink-0 text-[#16261B]/60"
                />
                <span className="truncate text-sm font-medium text-[#16261B] md:text-base">
                  {query}
                </span>
              </div>

              <p className="mt-4 font-mono text-[11px] text-[#75857A]">
                {resultCount}
              </p>

              <ul className="mt-5">
                {rows.map(
                  (
                    { position, displayUrl, headline, description, isClient },
                    index,
                  ) => (
                    <motion.li
                      key={displayUrl}
                      initial={reduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                      transition={
                        reduced
                          ? { duration: 0 }
                          : {
                              duration: 0.55,
                              delay: 0.35 + index * 0.12,
                              ease: EASE,
                            }
                      }
                      className={cn(
                        "flex gap-4 border-t border-[#CFD8C6] py-5 md:gap-5",
                        index === 0 && "pt-5",
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          "mt-1 flex size-6 shrink-0 items-center justify-center rounded-[3px] font-mono text-[11px] font-semibold tabular-nums",
                          isClient
                            ? "bg-[#2F7D46] text-[#F1F4E9]"
                            : "border border-[#16261B]/20 text-[#75857A]",
                        )}
                      >
                        {position}
                      </span>

                      <div className="min-w-0 flex-1">
                        <span className="block truncate font-mono text-[11px] text-[#75857A]">
                          {displayUrl}
                        </span>
                        <p className="mt-1.5 relative text-base leading-snug font-bold text-[#16261B] md:text-[1.0625rem]">
                          {isClient ? (
                            <motion.span
                              aria-hidden="true"
                              initial={reduced ? { scaleX: 1 } : { scaleX: 0 }}
                              whileInView={{ scaleX: 1 }}
                              viewport={{ once: true }}
                              transition={
                                reduced
                                  ? { duration: 0 }
                                  : { duration: 0.6, delay: 0.9, ease: EASE }
                              }
                              className="absolute -inset-x-2 inset-y-px origin-left -rotate-1 rounded-xs bg-[#A9D96B]/50"
                            />
                          ) : null}
                          <span className="relative">{headline}</span>
                        </p>
                        <p className="mt-1 max-w-[62ch] text-sm leading-relaxed text-[#47594B]">
                          {description}
                        </p>

                        {isClient ? (
                          <motion.span
                            initial={
                              reduced
                                ? { opacity: 1 }
                                : { opacity: 0, scale: 0.85 }
                            }
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={
                              reduced
                                ? { duration: 0 }
                                : { duration: 0.35, delay: 1.05, ease: EASE }
                            }
                            className="mt-3 inline-block -rotate-2 border border-[#2F7D46] px-2.5 py-1 font-mono text-[10px] font-bold tracking-[0.14em] text-[#2F7D46] uppercase"
                          >
                            {earnedBadge}
                          </motion.span>
                        ) : null}
                      </div>

                      {isClient ? (
                        <motion.div
                          initial={
                            reduced
                              ? { opacity: 1 }
                              : { opacity: 0, scale: 0.92 }
                          }
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={
                            reduced
                              ? { duration: 0 }
                              : { duration: 0.5, delay: 1.0, ease: EASE }
                          }
                          className="relative hidden aspect-4/3 w-28 shrink-0 overflow-hidden rounded-[2px] border border-[#16261B]/15 bg-[#EEF2E6] sm:block md:w-36"
                        >
                          <Image
                            src={resultImage.src}
                            alt={resultImage.alt}
                            fill
                            sizes="144px"
                            className="object-cover"
                          />
                        </motion.div>
                      ) : null}
                    </motion.li>
                  ),
                )}
              </ul>
            </div>
          </div>
        </motion.div>

        <div className="mt-8 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t border-[#CFD8C6] pt-4">
          <span className="font-mono text-[11px] text-[#75857A]">
            {queryLabel} {query}
          </span>
          <span className="font-mono text-[11px] text-[#75857A]">
            {pageLabel}
          </span>
        </div>
      </div>
    </section>
  );
}
