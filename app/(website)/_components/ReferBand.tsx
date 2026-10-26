import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { COMMISSION_LABEL, REFERRAL_STEPS } from "@/lib/constant/refer";
import { DoodleLayer, Halftone, Sparkle } from "./Doodles";
import CountUp from "./CountUp";

export default function ReferBand() {
  return (
    <section
      className="relative border-t py-16 md:px-10 md:py-20"
      aria-label="Refer and earn"
    >
      <DoodleLayer>
        <Halftone className="doodle-drift absolute top-8 right-2 hidden size-20 text-primary/20 lg:block" />
        <Sparkle className="doodle-drift absolute top-1/2 right-1/3 hidden size-5 text-primary/45 md:block" />
        <Sparkle
          className="doodle-drift absolute bottom-12 left-1/4 hidden size-3 text-foreground/25 lg:block"
          style={{ animationDelay: "1.6s" }}
        />
      </DoodleLayer>
      <Reveal y={20}>
        <div className="relative max-w-3xl">
          <h2 className="max-w-lg text-[clamp(1.75rem,3.5vw,2.75rem)] leading-tight font-semibold tracking-tight text-balance">
            Know someone who needs an agency?
          </h2>
          <p className="mt-5 max-w-xl text-[clamp(1.375rem,2.4vw,1.75rem)] leading-snug font-normal tracking-tight text-balance">
            Send them our way. When they sign their first project, you earn{" "}
            <CountUp value={COMMISSION_LABEL} duration={2}/> of it.
          </p>
        </div>
      </Reveal>

      <Reveal delay={0.08}>
        <ol className="mt-10 grid gap-x-12 gap-y-8 md:mt-12 md:grid-cols-3">
          {REFERRAL_STEPS.map((step, index) => (
            <li key={step.title} className="border-t border-border pt-5">
              <p
                aria-hidden="true"
                className="text-sm tabular-nums text-muted-foreground/70"
              >
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-3 text-lg font-semibold tracking-tight">
                {step.title}
              </h3>
              <p className="mt-2 max-w-xl leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </Reveal>

      <Reveal>
        <div className="mt-8">
          <Link
            href="/work-with-us/refer-&-earn"
            className="group inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-primary focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
          >
            How the referral programme works
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform "
            />
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
