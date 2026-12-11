"use client";

import { motion, useReducedMotion } from "framer-motion";
import ParallaxImage from "@/components/ParallaxImage";
import { WHY_CHOOSE } from "@/lib/constant/search-engine-marketing";
import { cn } from "@/lib/utils";
import WorksheetHead from "./WorksheetHead";

const EASE = [0.22, 1, 0.36, 1] as const;

export type WhyChooseData = {
  headTitle: string;
  items: typeof WHY_CHOOSE;
};

export const DEFAULT_DATA: WhyChooseData = {
  headTitle: "How we work, and what you can expect once a campaign is live",
  items: WHY_CHOOSE,
};

export default function WhyChoose({
  data = DEFAULT_DATA,
}: {
  data?: WhyChooseData;
}) {
  const { headTitle, items } = data;
  const reduced = useReducedMotion();

  return (
    <section
      className="relative overflow-hidden border-t md:bg-[#FFF4DE] py-20 md:px-10 md:py-24"
      aria-label="Why choose S-Sense Media"
    >
      <WorksheetHead data={{ title: headTitle }} tone="cream" />

      <div className="mt-16">
        {items.map(({ title, description, image }, index) => (
          <motion.div
            key={title}
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -12% 0px" }}
            transition={{ duration: 0.8, ease: EASE }}
            className="grid items-center gap-6 border-t border-[#132B3F]/20 py-10 md:grid-cols-12 md:gap-10 md:py-12"
          >
            <div
              className={cn(
                "md:col-span-7 md:row-start-1",
                index % 2 === 1 ? "md:col-start-6" : "md:col-start-1",
              )}
            >
              <motion.div
                initial={
                  reduced
                    ? { clipPath: "inset(0 0 0 0)" }
                    : { clipPath: "inset(0 0 100% 0)" }
                }
                whileInView={{ clipPath: "inset(0 0 0 0)" }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                transition={{
                  duration: reduced ? 0 : 0.9,
                  delay: reduced ? 0 : 0.15,
                  ease: EASE,
                }}
                className="relative overflow-hidden rounded-sm border border-[#132B3F]/25 bg-[#132B3F]"
              >
                <ParallaxImage
                  src={image.src}
                  alt={image.alt}
                  className="aspect-16/10"
                  sizes="(max-width: 768px) 100vw, 58vw"
                  amount={9}
                />
              </motion.div>
            </div>

            <div
              className={cn(
                "md:col-span-5 md:row-start-1",
                index % 2 === 1
                  ? "md:col-start-1 md:pr-4"
                  : "md:col-start-8 md:pl-4",
              )}
            >
              <h3 className="mt-3 max-w-[28ch] text-[clamp(1.5rem,2.2vw,4rem)] leading-tight font-black tracking-tight text-[#132B3F]">
                {title}
              </h3>
              <p className="mt-4 max-w-[48ch] leading-relaxed text-[#132B3F]/75">
                {description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
