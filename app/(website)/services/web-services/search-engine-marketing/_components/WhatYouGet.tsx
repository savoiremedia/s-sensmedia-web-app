"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  DoodleLayer,
  PlusGrid,
  Squiggle,
} from "@/app/(website)/_components/Doodles";
import { SEM_DELIVERABLES } from "@/lib/constant/search-engine-marketing";
import WorksheetHead from "./WorksheetHead";

const EASE = [0.22, 1, 0.36, 1] as const;

export type WhatYouGetData = {
  headTitle: string;
  heading: string;
  description: string;
  footnote: string;
  deliverables: typeof SEM_DELIVERABLES;
};

export const DEFAULT_DATA: WhatYouGetData = {
  headTitle: "",
  heading: "What you get with S-Sense Media",
  description:
    "Five things, done properly, instead of twelve done once. Nothing here is a one-off - each one is revisited every week the campaign runs.",
  footnote: "renewed weekly",
  deliverables: SEM_DELIVERABLES,
};

export default function WhatYouGet({
  data = DEFAULT_DATA,
}: {
  data?: WhatYouGetData;
}) {
  const { headTitle, heading, description, footnote, deliverables } = data;
  const reduced = useReducedMotion();

  return (
    <section
      className="relative overflow-hidden border-t py-20 md:px-10 md:py-24"
      aria-label="What you get"
    >
      <DoodleLayer>
        <PlusGrid className="absolute bottom-10 left-[3%] hidden size-12 text-[#132B3F]/12 xl:block" />
      </DoodleLayer>

      <WorksheetHead data={{ title: headTitle }} tone="paper" />
      <h2
        className={
          "max-w-xl text-[clamp(2.1rem,4.6vw,3.6rem)] font-black leading-[1.02] tracking-tight text-balance text-[#0E2231]"
        }
      >
        {heading}
      </h2>

      <div className="relative mt-16 grid gap-12 lg:grid-cols-12 lg:gap-16">
        <aside className="lg:col-span-4">
          <motion.div
            initial={reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <div className="border-t-2 border-[#132B3F] pt-5">
              <p className="mt-4 max-w-[34ch] text-[1.0625rem] leading-relaxed text-muted-foreground">
                {description}
              </p>
              <Squiggle
                aria-hidden="true"
                className="mt-7 w-32 text-[#FF8A5C]"
              />
              <p className="mt-7 font-mono uppercase text-[0.7rem] font-semibold text-[#132B3F]/65 ">
                {footnote}
              </p>
            </div>
          </motion.div>
        </aside>

        <div className="lg:col-span-8">
          <ol className="border-t border-[#132B3F]/20">
            {deliverables.map(({ title, description }, index) => (
              <motion.li
                key={title}
                initial={reduced ? { opacity: 1 } : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                transition={
                  reduced
                    ? { duration: 0 }
                    : { duration: 0.6, delay: index * 0.08, ease: EASE }
                }
                className="group relative grid gap-3 border-b border-[#132B3F]/20 py-7  sm:gap-6"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[#FF8A5C] transition-transform duration-500 ease-out motion-safe:group-hover:scale-x-100 motion-reduce:transition-none"
                />

                <div>
                  <h3 className="max-w-lg text-[clamp(1.25rem,1.9vw,1.6rem)] leading-tight font-bold tracking-tight text-[#132B3F]">
                    {title}
                  </h3>
                  <p className="mt-2.5 max-w-xl leading-relaxed text-muted-foreground">
                    {description}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
