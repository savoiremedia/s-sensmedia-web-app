import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { PROCESS_STEPS } from "@/lib/constant/story";

export default function HowWeWork() {
  return (
    <section className="border-t py-16 md:px-10 md:py-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="text-[clamp(1.75rem,3.5vw,2.75rem)] leading-tight font-semibold tracking-tight text-balance">
          How the work runs.
        </h2>
        <Link
          href="/our-story"
          className="group inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-primary"
        >
          Our story
          <ArrowRight
            aria-hidden="true"
            className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
          />
        </Link>
      </div>

      <ol className="mt-10 grid gap-y-10 md:mt-14 md:grid-cols-4 md:gap-x-10">
        {PROCESS_STEPS.map((step, index) => (
          <li key={step.title} className="relative border-t border-border pt-5">
            {index < PROCESS_STEPS.length - 1 && (
              <ArrowRight
                aria-hidden="true"
                className="absolute -top-2 right-0 hidden size-4 bg-background px-2 text-muted-foreground/50 box-content md:block"
              />
            )}
            <h3 className="text-lg font-semibold tracking-tight">
              {step.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {step.description}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
