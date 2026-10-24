import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Reveal from "@/components/Reveal";

export default function TeamCta() {
  return (
    <section className="border-t  py-16 md:px-10 md:py-20">
      <Reveal>
        <div className="relative overflow-hidden rounded-4xl border border-border bg-muted/30 px-6 py-14 text-center md:px-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -left-16 size-72 rounded-full bg-foreground/5 blur-3xl"
          />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight">
              Want to be part of this?
            </h2>
            <p className="mx-auto mt-3 max-w-xl leading-relaxed text-muted-foreground">
              We&rsquo;re often hiring curious, talented people. Take a look at
              what&rsquo;s open right now.
            </p>
            <Link
              href="/work-with-us/careers"
              className="mt-8 inline-flex items-center gap-2 rounded-4xl bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-all duration-300 hover:scale-[1.03] hover:bg-primary/80"
            >
              View open positions
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
