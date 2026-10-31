import { Sparkle } from "@/app/(website)/_components/Doodles";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import { DELIVERABLES } from "@/lib/constant/consultant";
import { cn } from "@/lib/utils";

const CHIP_STYLES = [
  "bg-primary text-primary-foreground",
  "bg-[#FFD84D] text-[#132B3F]",
  "bg-[#FF8A5C] text-white",
];

export default function WhatYouGet() {
  return (
    <section
      className="relative border-t py-16 md:px-10 md:py-20"
      aria-label="What you will get from us"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none"
      >
        <Sparkle
          aria-hidden="true"
          className="doodle-drift absolute top-10 right-[6%] hidden size-4 text-primary/45 md:block"
        />
      </div>

      <ScrollStagger className="relative">
        <ScrollStaggerItem y={20}>
          <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight text-balance">
            What you&rsquo;ll get from us
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Three pillars, every engagement.
          </p>
        </ScrollStaggerItem>

        <div className="mt-10 grid divide-y divide-border border-y border-border lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {DELIVERABLES.map(({ title, description }, index) => (
            <ScrollStaggerItem key={title} y={24}>
              <div className="h-full p-6 lg:p-8">
                <span
                  aria-hidden="true"
                  className={cn(
                    "inline-flex size-9 items-center justify-center rounded-full text-sm font-bold tracking-tight tabular-nums shadow-sm",
                    CHIP_STYLES[index % CHIP_STYLES.length],
                  )}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-xl font-semibold tracking-tight">
                  {title}
                </h3>
                <p className="mt-2 max-w-[46ch] leading-relaxed text-muted-foreground">
                  {description}
                </p>
              </div>
            </ScrollStaggerItem>
          ))}
        </div>
      </ScrollStagger>
    </section>
  );
}
