import Link from "next/link";
import {
  ScrollStagger,
  ScrollStaggerItem,
} from "@/components/ScrollReveal";
import {
  Accordion,
  AccordionContent,
  AccordionHeader,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { CONTACT_EMAIL, FAQS } from "@/lib/constant/contact";
import { cn } from "@/lib/utils";
import { DoodleLayer, Sparkle } from "../../_components/Doodles";
import { Plus } from "lucide-react";


const PLUS_CHIP_STYLES = [
  "bg-primary text-primary-foreground",
  "bg-[#FFD84D] text-[#132B3F]",
  "bg-[#FF8A5C] text-white",
  "bg-foreground text-background",
];

export default function ContactFaq() {
  return (
    <section
      className="relative overflow-hidden py-16 md:px-10 md:py-24"
      aria-label="Common questions"
    >
      <DoodleLayer>
        <Sparkle
          aria-hidden="true"
          className="doodle-drift absolute top-16 right-[6%] hidden size-4 text-[#FF8A5C]/60 lg:block"
        />
        <Sparkle
          aria-hidden="true"
          className="doodle-drift absolute bottom-16 left-[4%] hidden size-5 text-[#132B3F]/20 lg:block"
          style={{ animationDelay: "2.5s" }}
        />
      </DoodleLayer>

      <ScrollStagger className="relative px-0 md:px-0">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-x-14">
          <div className="lg:sticky lg:top-10 lg:col-span-5">
            <ScrollStaggerItem className="relative inline-block">
              <h2
                aria-label="Common questions"
                className="text-[clamp(2.5rem,6vw,4.5rem)] leading-[0.95] font-black tracking-tight text-[#FF8A5C] uppercase"
              >
                <span aria-hidden="true" className="block">
                  Common
                </span>
                <span aria-hidden="true" className="block">
                  questions
                </span>
              </h2>
              <p
                aria-hidden="true"
                className="absolute -top-6 right-0 inline-flex rotate-3 items-center rounded-full border-2 border-dashed border-[#132B3F] bg-[#FFF4DE] px-4 py-2 text-[0.7rem] font-bold tracking-[0.2em] text-[#132B3F] uppercase shadow-md md:text-xs"
              >
                Answers inside
              </p>
              <p className="mt-6 max-w-[38ch] leading-relaxed text-muted-foreground">
                Can&rsquo;t find yours here -{" "}
                <Link
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="rounded-sm text-foreground underline underline-offset-4 transition-colors hover:text-primary focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
                >
                  mail us
                </Link>{" "}
                and we&rsquo;ll answer directly.
              </p>
            </ScrollStaggerItem>
          </div>

          <ScrollStaggerItem className="lg:col-span-7">
            <Accordion className="border-t border-dashed border-[#132B3F]/30">
              {FAQS.map(({ question, answer }, index) => (
                <AccordionItem
                  key={question}
                  className="border-b border-dashed border-[#132B3F]/30"
                >
                  <AccordionHeader>
                    <AccordionTrigger className="group flex w-full items-center justify-between gap-6 py-5 text-left text-base font-medium outline-none transition-colors focus-visible:ring-[3px] focus-visible:ring-ring/50 md:text-lg">
                      {question}
                      <span
                        aria-hidden="true"
                        className={cn(
                          "flex size-8 shrink-0 items-center justify-center rounded-full shadow-sm transition-all duration-300 group-hover:scale-110 group-aria-expanded:rotate-45 motion-reduce:transition-none",
                          PLUS_CHIP_STYLES[index % PLUS_CHIP_STYLES.length],
                        )}
                      >
                      <Plus size={20}/>
                      </span>
                    </AccordionTrigger>
                  </AccordionHeader>
                  <AccordionContent className="max-w-2xl pb-6 text-sm leading-relaxed text-muted-foreground transition-opacity duration-150 data-starting-style:opacity-0 data-ending-style:opacity-0 md:text-base">
                    {answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </ScrollStaggerItem>
        </div>
      </ScrollStagger>
    </section>
  );
}
