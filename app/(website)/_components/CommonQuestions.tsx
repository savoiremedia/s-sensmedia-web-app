import { Plus } from "lucide-react";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import ScrollReveal from "@/components/ScrollReveal";
import {
  Accordion,
  AccordionContent,
  AccordionHeader,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FAQS } from "@/lib/constant/contact";

const HOME_FAQS = FAQS.slice(0, 5);

export default function CommonQuestions() {
  return (
    <section
      className="border-t py-16 md:px-10 md:py-20"
      aria-label="Common questions"
    >
      <Reveal y={20}>
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <h2 className="max-w-xl text-[clamp(1.75rem,3.5vw,2.75rem)] leading-tight font-semibold tracking-tight">
            Questions, answered.
          </h2>
          <p className="max-w-lg text-muted-foreground">
            The ones we hear most, before the first call.
          </p>
        </div>
      </Reveal>

      <ScrollReveal y={40} delay={0.08}>
        <div className="mt-10 md:mt-12">
          <Accordion className="border-t border-border">
            {HOME_FAQS.map(({ question, answer }, index) => (
              <AccordionItem key={question} className="border-b border-border">
                <AccordionHeader>
                  <AccordionTrigger className="group flex w-full items-center gap-4 py-5 text-left text-base font-medium outline-none transition-colors focus-visible:ring-[3px] focus-visible:ring-ring/50 md:text-lg">
                    <span
                      aria-hidden="true"
                      className="w-7 shrink-0 text-sm font-normal tabular-nums text-muted-foreground/70"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1">{question}</span>
                    <Plus
                      aria-hidden="true"
                      className="size-5 shrink-0 text-muted-foreground transition-all duration-300 group-hover:text-primary group-aria-expanded:rotate-45 group-aria-expanded:text-primary"
                    />
                  </AccordionTrigger>
                </AccordionHeader>
                <AccordionContent className="ml-11 max-w-5xl pb-6 text-sm leading-relaxed text-muted-foreground transition-opacity duration-150 data-starting-style:opacity-0 data-ending-style:opacity-0 md:text-base">
                  {answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <p className="mt-8 text-sm text-muted-foreground">
          Something else on your mind?{" "}
          <Link
            href="/contact-us"
            className="rounded-sm text-foreground underline underline-offset-4 transition-colors hover:text-primary focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
          >
            Send us a message
          </Link>{" "}
          and we&rsquo;ll answer directly.
        </p>
      </ScrollReveal>
    </section>
  );
}
