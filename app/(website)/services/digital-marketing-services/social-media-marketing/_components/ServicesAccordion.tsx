import { Plus } from "lucide-react";
import Reveal from "@/components/Reveal";
import {
  Accordion,
  AccordionContent,
  AccordionHeader,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ADDITIONAL_SERVICES } from "@/lib/constant/social-media-marketing";

export default function ServicesAccordion() {
  return (
    <section className="border-t py-16 md:px-10 md:py-20">
      <Reveal>
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-x-14">
          <div className="lg:col-span-5">
            <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight">
              Our additional services
            </h2>
            <p className="mt-4 max-w-[38ch] leading-relaxed text-muted-foreground">
              Everything that keeps a presence alive between campaigns.
            </p>
          </div>

          <div className="lg:col-span-7">
            <Accordion className="border-t border-border">
              {ADDITIONAL_SERVICES.map(({ title, description }) => (
                <AccordionItem key={title} className="border-b border-border">
                  <AccordionHeader>
                    <AccordionTrigger className="group flex w-full items-center justify-between gap-6 py-5 text-left text-base font-medium outline-none transition-colors focus-visible:ring-[3px] focus-visible:ring-ring/50 md:text-lg">
                      {title}
                      <Plus
                        aria-hidden="true"
                        className="size-5 shrink-0 text-muted-foreground transition-all duration-300 group-hover:text-primary group-aria-expanded:rotate-45 group-aria-expanded:text-primary"
                      />
                    </AccordionTrigger>
                  </AccordionHeader>
                  <AccordionContent className="max-w-[64ch] pb-6 text-sm leading-relaxed text-muted-foreground transition-opacity duration-150 data-starting-style:opacity-0 data-ending-style:opacity-0 md:text-base">
                    {description}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
