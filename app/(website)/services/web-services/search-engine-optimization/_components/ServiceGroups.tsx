"use client";

import { motion, useReducedMotion } from "framer-motion";
import { SERVICE_GROUPS } from "@/lib/constant/search-engine-optimization";
import LedgerHead from "./LedgerHead";

const EASE = [0.22, 1, 0.36, 1] as const;

const CHAPTERS = [
  { ink: "#2F7D46", mark: "#A9D96B" },
  { ink: "#1E6B3A", mark: "#CFD8C6" },
  { ink: "#164E2A", mark: "#EEF2E6" },
] as const;

export type ServiceGroupsData = {
  headTitle: string;
  headSupport: string;
  groups: typeof SERVICE_GROUPS;
};

export const DEFAULT_DATA: ServiceGroupsData = {
  headTitle: "The full suite, in three parts",
  headSupport:
    "SEO is not a single task - it is work done in an order that compounds. The site gets crawlable first, then the rest of the web points at it, then the pages themselves earn the click.",
  groups: SERVICE_GROUPS,
};

export default function ServiceGroups({
  data = DEFAULT_DATA,
}: {
  data?: ServiceGroupsData;
}) {
  const { headTitle, headSupport, groups } = data;
  const reduced = useReducedMotion();

  return (
    <section
      className="relative overflow-hidden border-t md:bg-[#F8FAF6] py-24 md:px-12 "
      aria-label="The full suite"
    >
      <LedgerHead data={{ title: headTitle, support: headSupport }} />

      <div className="mt-16 grid gap-8 md:grid-cols-3 md:gap-10 lg:gap-14">
        {groups.map(({ title, blurb, items }, index) => {
          const { ink, mark } = CHAPTERS[index % CHAPTERS.length];
          return (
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
              className="group relative rounded-2xl border-2 bg-white/80 backdrop-blur-sm p-8 md:p-12 shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-[1.02]"
              style={{ borderColor: `${ink}20` }}
            >
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-5 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: `linear-gradient(135deg, ${ink}, ${mark})`,
                }}
                aria-hidden="true"
              />

              <div className="relative flex items-start gap-4 mb-3">
                <h3 className="text-[clamp(1.25rem,2vw,1.75rem)] leading-tight font-extrabold tracking-tight text-[#16261B] mt-1">
                  {title}
                </h3>
              </div>

              <p className="mt-5 max-w-xl leading-relaxed text-[#47594B] text-base">
                {blurb}
              </p>

              <ul className="mt-8 space-y-4">
                {items.map(({ name, detail }, itemIndex) => (
                  <li
                    key={name}
                    className="relative pl-8 py-3 rounded-lg hover:bg-[#F8FAF6] transition-colors duration-200"
                  >
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 flex items-center gap-3">
                      <span
                        className="shrink-0 w-6 h-6 rounded-full border-3 flex items-center justify-center transition-all duration-300"
                        style={{
                          borderColor: ink,
                          backgroundColor: "transparent",
                        }}
                        aria-hidden="true"
                      >
                        <span
                          className="w-2 h-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                          style={{ backgroundColor: ink }}
                        />
                      </span>
                    </div>
                    <div>
                      <span className="block text-sm leading-snug font-semibold text-[#16261B]">
                        {name}
                      </span>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#75857A]">
                        {detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
