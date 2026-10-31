import Link from "next/link";
import { Orbit } from "@/app/(website)/_components/Doodles";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import { WHY_CHOOSE } from "@/lib/constant/brand-management";

export default function WhyChooseMatrix() {
  return (
    <section
      className="relative border-t py-16 md:px-10 md:py-20"
      aria-label="Why choose S-Sense Media"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none"
      >
        <Orbit className="doodle-drift absolute -top-4 right-5 hidden size-24 text-primary/15 lg:block" />
      </div>

      <ScrollStagger className="relative">
        <ScrollStaggerItem y={20}>
          <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight text-balance">
            Why choose S-Sense Media
          </h2>
          <p className="mt-4 max-w-[58ch] leading-relaxed text-muted-foreground">
            The difference shows up in how we work - not just what we deliver.
          </p>
        </ScrollStaggerItem>

        <div className="mt-10 grid gap-px overflow-hidden rounded-4xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE.map(({ title, description }) => (
            <ScrollStaggerItem key={title} y={20} className="bg-background">
              <div className="h-full bg-background px-6 py-8 transition-colors duration-300 hover:bg-muted/50 motion-reduce:transition-none">
                <h3 className="font-semibold tracking-tight">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {description}
                </p>
              </div>
            </ScrollStaggerItem>
          ))}

          <ScrollStaggerItem y={20} className="bg-background">
            <Link
              href="/contact-us"
              className="group flex h-full flex-col justify-between bg-primary px-6 py-8 text-primary-foreground outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
              <span className="font-semibold tracking-tight">
                Start a project
              </span>
              <span className="mt-2 text-sm text-primary-foreground/80">
                Tell us what you&rsquo;re building - we&rsquo;ll reply with a
                plan.
              </span>
            </Link>
          </ScrollStaggerItem>
        </div>
      </ScrollStagger>
    </section>
  );
}
