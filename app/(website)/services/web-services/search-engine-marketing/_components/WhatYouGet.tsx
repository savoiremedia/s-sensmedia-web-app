import Reveal from "@/components/Reveal";
import { SEM_DELIVERABLES } from "@/lib/constant/search-engine-marketing";
import { cn } from "@/lib/utils";

export default function WhatYouGet() {
  return (
    <section className="border-t py-16 md:px-10 md:py-20">
      <Reveal>
        <div className="grid gap-6 md:grid-cols-2 md:items-end md:gap-12">
          <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight">
            What you get with S-Sense Media
          </h2>
          <p className="max-w-2xl leading-relaxed text-muted-foreground">
            Five things, done properly, instead of twelve done once. Nothing
            here is a one-off - each one is revisited every week the campaign
            runs.
          </p>
        </div>

        <ul className="mt-12 border-t border-border">
          {SEM_DELIVERABLES.map(({ title, description }, index) => (
            <li
              key={title}
              className={cn(
                "grid gap-2 py-7 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-12",
                index < SEM_DELIVERABLES.length - 1 && "border-b border-border",
              )}
            >
              <h3 className="text-[clamp(1.15rem,1.5vw,1.35rem)] leading-tight font-medium tracking-tight md:pr-8">
                {title}
              </h3>
              <p className="max-w-xl leading-relaxed text-muted-foreground">
                {description}
              </p>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
