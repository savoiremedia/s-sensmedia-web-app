"use client";

import { DoodleLayer, Sparkle } from "@/app/(website)/_components/Doodles";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import {
  Accordion,
  AccordionContent,
  AccordionHeader,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ADDITIONAL_SERVICES } from "@/lib/constant/social-media-marketing";

export type ServicesAccordionData = {
  heading: string;
  description: string;
  countLabel: string;
  windowTitle: string;
  statusLabel: string;
  draftLabel: string;
  services: typeof ADDITIONAL_SERVICES;
};

export const DEFAULT_DATA: ServicesAccordionData = {
  heading: "Our additional services",
  description: "Everything that keeps a presence alive between campaigns.",
  countLabel: "unread messages",
  windowTitle: "messages · services",
  statusLabel: "All caught up ✓",
  draftLabel: "Draft ✓",
  services: ADDITIONAL_SERVICES,
};

export default function ServicesAccordion({
  data = DEFAULT_DATA,
}: {
  data?: ServicesAccordionData;
}) {
  const {
    heading,
    description,
    countLabel,
    windowTitle,
    statusLabel,
    draftLabel,
    services,
  } = data;
  return (
    <section className="relative overflow-hidden border-t py-16 md:px-10 md:py-20 bg-white">
      <DoodleLayer>
        <Sparkle
          aria-hidden="true"
          className="absolute top-12 right-[7%] hidden size-11 text-[#FFD84D]/20 lg:block"
        />
      </DoodleLayer>

      <ScrollStagger className="relative">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-x-14">
          <ScrollStaggerItem y={20} className="lg:col-span-5">
            <h2 className="mt-5 text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight">
              {heading}
            </h2>
            <p className="mt-4 max-w-[38ch] leading-relaxed text-muted-foreground">
              {description}
            </p>
            <p className="mt-6 inline-flex items-center gap-2 rounded-full border-4 border-dashed border-primary/20 px-4 py-2 text-[0.65rem] font-extrabold uppercase tracking-[0.14em] text-[#132B3F]/60">
              <span
                aria-hidden="true"
                className="size-2 animate-pulse rounded-full bg-[#FF8A5C]"
              />
              {services.length} {countLabel}
            </p>
          </ScrollStaggerItem>

          <ScrollStaggerItem y={24} className="lg:col-span-7">
            <div className="overflow-hidden rounded-3xl border-2 border-[#132B3F]/10 bg-[#FFFDF8] shadow-sm">
              <div className="flex items-center gap-3 border-b-2 border-dashed border-[#132B3F]/15 px-5 py-3.5">
                <span aria-hidden="true" className="flex gap-1.5">
                  <span className="size-2.5 rounded-full bg-[#FF8A5C]" />
                  <span className="size-2.5 rounded-full bg-[#FFD84D]" />
                  <span className="size-2.5 rounded-full bg-[#132B3F]/25" />
                </span>
                <span className="text-[0.65rem] font-extrabold uppercase tracking-[0.16em] text-[#132B3F]/60">
                  {windowTitle}
                </span>
                <span className="ml-auto text-[0.6rem] font-extrabold uppercase tracking-wider text-[#FF8A5C]">
                  {statusLabel}
                </span>
              </div>

              <Accordion>
                {services.map(({ title, description }, index) => (
                  <AccordionItem
                    key={title}
                    className="border-b border-dashed border-[#132B3F]/15 last:border-b-0"
                  >
                    <AccordionHeader>
                      <AccordionTrigger className="group flex w-full items-center gap-3.5 px-5 py-4 text-left outline-none transition-colors duration-300 hover:bg-white focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-expanded:bg-white motion-reduce:transition-none">
                        <span
                          aria-hidden="true"
                          className="size-2 shrink-0 rounded-full bg-[#FF8A5C] transition-all duration-300 group-aria-expanded:w-0 group-aria-expanded:opacity-0 motion-reduce:transition-none"
                        />
                        <span className="shrink-0 text-[0.65rem] font-black tabular-nums tracking-wider text-[#132B3F]/40">
                          RE {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="min-w-0 flex-1 text-sm font-bold tracking-tight transition-colors duration-300 group-hover:text-[#FF8A5C] group-aria-expanded:text-[#FF8A5C] md:text-base motion-reduce:transition-none">
                          {title}
                        </span>
                        <span
                          aria-hidden="true"
                          className="relative size-5 shrink-0 transition-transform duration-300 group-aria-expanded:rotate-45 motion-reduce:transition-none"
                        >
                          <span className="absolute top-1/2 left-0 h-0.5 w-5 -translate-y-1/2 rounded-full bg-[#132B3F]" />
                          <span className="absolute left-1/2 top-0 h-5 w-0.5 -translate-x-1/2 rounded-full bg-[#132B3F]" />
                        </span>
                      </AccordionTrigger>
                    </AccordionHeader>
                    <AccordionContent className="px-5 pb-5 pl-[3.4rem] text-sm leading-relaxed text-muted-foreground transition-opacity duration-150 data-starting-style:opacity-0 data-ending-style:opacity-0 md:text-base">
                      <span className="mb-2 block w-max -rotate-1 rounded-full bg-[#FFD84D]/30 px-2.5 py-0.5 text-[0.55rem] font-extrabold uppercase tracking-wider text-[#132B3F]">
                        {draftLabel}
                      </span>
                      {description}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </ScrollStaggerItem>
        </div>
      </ScrollStagger>
    </section>
  );
}
