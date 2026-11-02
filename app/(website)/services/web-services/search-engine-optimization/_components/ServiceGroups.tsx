"use client";

import { motion, useReducedMotion } from "framer-motion";
import { SERVICE_GROUPS } from "@/lib/constant/search-engine-optimization";
import LedgerHead from "./LedgerHead";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function ServiceGroups() {
  const reduced = useReducedMotion();

  return (
    <section
      className="relative overflow-hidden border-t bg-[#EEF2E6] py-20 md:px-10 md:py-24"
      aria-label="The full suite"
    >
      <div className="mx-auto ">
        <LedgerHead
         
          title="The full suite, in three parts"
          support="SEO is not a single task - it is work done in an order that compounds. The site gets crawlable first, then the rest of the web points at it, then the pages themselves earn the click."
        />

        <div className="mt-14 grid gap-y-12 md:grid-cols-3 md:gap-12 lg:gap-16">
          {SERVICE_GROUPS.map(({ title, blurb, items }, index) => (
            <motion.div
              key={title}
              initial={reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={
                reduced
                  ? { duration: 0 }
                  : { duration: 0.65, delay: 0.12 + index * 0.1, ease: EASE }
              }
              className="relative"
            >
              {/* chapter mark */}
              <div
                className={cn(
                  "absolute -inset-y-2 top-[calc(50%_-_1px)] left-0 w-[1px] bg-[#16261B]/25",
                  index > 0 ? "" : "",
                )}
                aria-hidden="true"
              />
              <span
                className="block -ml-1 inline-block border-l border-[#16261B]/25 pl-3 font-mono text-[0.75rem] font-bold tracking-[0.2em] text-[#16261B]/40"
                aria-hidden="true"
              >
                0{index + 1}
              </span>

              <h3
                className="mt-2 mb-5 text-[clamp(1.25rem,2vw,1.6rem)] leading-tight font-bold tracking-tight text-[#16261B] md:text-[clamp(1.4rem,2.2vw,1.9rem)]"
              >
                {title}
              </h3>
              <p className="mb-6 max-w-[42ch] leading-relaxed text-[#47594B]">
                {blurb}
              </p>

              <ul className="divide-y divide-[#CFD8C6]/60">
                {items.map(({ name, detail }) => (
                  <li key={name} className="py-4 last:pb-0">
                    <div className="relative flex items-center gap-3">
                      <span
                        className={cn(
                          "shrink-0 size-5 border border-[#2F7D46] text-[#2F7D46]",
                        )}
                        aria-hidden="true"
                      />
                      <span className="flex-1 text-sm leading-snug font-medium text-[#16261B]">
                        {name}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#75857A]">
                      {detail}
                    </p>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
