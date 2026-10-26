import { ArrowDown, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import HeroBackdrop from "@/components/HeroBackdrop";
import Reveal from "@/components/Reveal";
import { buttonVariants } from "@/components/ui/button";
import { CAREER_STATS } from "@/lib/constant/careers";
import CountUp from "@/app/(website)/_components/CountUp";

export default function CareersHero() {
  return (
    <section className="relative isolate overflow-hidden px-6 pt-16 pb-14 md:px-10 md:pt-24">
      <Reveal>
        <HeroBackdrop accent />

        <div className="relative mx-auto flex max-w-3xl flex-col items-center text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur">
            <span className="size-1.5 rounded-full bg-foreground" />
            Join our team
          </p>

          <h1 className="mt-6 text-[clamp(2.25rem,6vw,4.5rem)] leading-[1.04] font-semibold tracking-tight">
            Do work that{" "}
            <span className="text-muted-foreground">gets noticed.</span>
          </h1>

          <p className="mt-5 max-w-xl leading-relaxed text-muted-foreground">
            Join a young, fast-moving creative studio in Mumbai where ideas
            travel fst, ownership comes early, and your work ships to real
            audiences - not into a drawer.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="#open-positions"
              className={buttonVariants({ variant: "default", size: "lg" })}
            >
              View open positions
              <ArrowDown aria-hidden="true" />
            </Link>
            <Link
              href="/work-with-us/meet-the-team"
              className={buttonVariants({ variant: "outline", size: "lg" })}
            >
              Meet the team
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </div>

        <dl className="relative mx-auto mt-16 grid max-w-4xl grid-cols-2 gap-px overflow-hidden rounded-4xl border border-border bg-border sm:grid-cols-4">
          {CAREER_STATS.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center gap-1 bg-background px-4 py-6 text-center"
            >
              <dt className="text-3xl font-semibold tracking-tight">
               <CountUp value={stat.value} delay={0} duration={5} />
              </dt>
              <dd className="text-sm text-muted-foreground">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
