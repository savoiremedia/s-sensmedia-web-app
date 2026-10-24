import Reveal from "@/components/Reveal";
import { DELIVERABLES } from "@/lib/constant/consultant";

export default function WhatYouGet() {
  return (
    <section className="border-t py-16 md:px-10 md:py-20">
      <Reveal>
        <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight">
          What you&rsquo;ll get from us
        </h2>
        <p className="mt-4  leading-relaxed text-muted-foreground">
          Three pillars, every engagement.
        </p>

        <div className="mt-10 grid  divide-y divide-border border-y border-border lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {DELIVERABLES.map(({ title, description }) => (
            <div key={title} className="p-6 lg:p-8">
              <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
              <p className="mt-2 max-w-[46ch] leading-relaxed text-muted-foreground">
                {description}
              </p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
