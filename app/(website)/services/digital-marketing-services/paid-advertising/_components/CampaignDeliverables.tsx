import { Check } from "lucide-react";
import Reveal from "@/components/Reveal";
import { DELIVERABLES } from "@/lib/constant/paid-advertising";
import { cn } from "@/lib/utils";

const LAST_INDEX = DELIVERABLES.length - 1;
const LAST_FILLS_ROW = DELIVERABLES.length % 2 === 1;

export default function CampaignDeliverables() {
  return (
    <section className="border-t py-16 md:px-10 md:py-20">
      <Reveal>
        <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight">
          What you get from us
        </h2>
        <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
          Everything here is included in the engagement - no surprise line items
          later.
        </p>

        <ul className="mt-10 grid  gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2">
          {DELIVERABLES.map(({ title, description }, index) => (
            <li
              key={title}
              className={cn(
                "flex items-start gap-3 bg-background p-6 md:p-8",
                index === LAST_INDEX && LAST_FILLS_ROW && "sm:col-span-2",
              )}
            >
              <Check className="h-6 w-6 shrink-0 text-primary" />
              <div>
                <h3 className="font-medium tracking-tight">{title}</h3>
                <p className="mt-1 max-w-[56ch] text-sm leading-relaxed text-muted-foreground">
                  {description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
