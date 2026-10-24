import Link from "next/link";
import Reveal from "@/components/Reveal";
import { WHY_CHOOSE } from "@/lib/constant/brand-management";

export default function WhyChooseMatrix() {
  return (
    <section className="border-t py-16 md:px-10 md:py-20">
      <Reveal>
        <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight">
          Why choose S-Sense Media
        </h2>
        <p className="mt-4 max-w-[58ch] leading-relaxed text-muted-foreground">
          The difference shows up in how we work - not just what we deliver.
        </p>

        <div className="mt-10 grid  gap-px overflow-hidden rounded-4xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE.map(({ title, description }) => (
            <div key={title} className="bg-background px-6 py-8">
              <h3 className="font-semibold tracking-tight">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {description}
              </p>
            </div>
          ))}
          <Link
            href="/contact-us"
            className="group flex flex-col justify-between bg-primary px-6 py-8 text-primary-foreground outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
          >
            <span className="font-semibold tracking-tight">
              Start a project
            </span>
            <span className="mt-2 text-sm text-primary-foreground/80">
              Tell us what you&rsquo;re building - we&rsquo;ll reply with a
              plan.
            </span>
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
