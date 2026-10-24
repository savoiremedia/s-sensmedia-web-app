import Reveal from "@/components/Reveal";
import { WEB_DELIVERABLES } from "@/lib/constant/designing-development";

export default function WhatYouGet() {
  return (
    <section className="border-t py-16 md:px-10 md:py-20">
      <Reveal>
        <div className="grid gap-6 md:grid-cols-2 md:items-end md:gap-12">
          <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight">
            What you get from S-Sense Media
          </h2>
          <p className="max-w-xl leading-relaxed text-muted-foreground">
            Every build ships with the same three things, whether it's a landing
            page or a full e-commerce store.
          </p>
        </div>

        <div className="mt-12 grid divide-y divide-border border-t border-foreground md:grid-cols-3 md:divide-y-0 md:gap-12">
          {WEB_DELIVERABLES.map(({ title, description }) => (
            <div key={title} className="py-6 md:py-7">
              <h3 className="text-[clamp(1.15rem,1.5vw,1.35rem)] leading-tight font-medium tracking-tight">
                {title}
              </h3>
              <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground">
                {description}
              </p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
