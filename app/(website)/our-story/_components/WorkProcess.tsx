import { ArrowDown } from "lucide-react";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { buttonVariants } from "@/components/ui/button";
import { PROCESS_STEPS } from "@/lib/constant/story";

export default function WorkProcess() {
  return (
    <section className="border-t py-16 md:px-10 md:py-20">
      <Reveal>
        <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight">
          How we work
        </h2>
        <p className="mt-4 max-w-[58ch] leading-relaxed text-muted-foreground">
          Four steps from first call to real results - the same path whether
          it&rsquo;s a logo or a full launch.
        </p>

        {/* One vertical path: the rail runs behind the oversized station numbers
          (each number knocks it out), keeps going past the last phase and
          points down at the CTA - the process ends where your message begins. */}
        <div className="relative mt-12 max-w-3xl">
          <span
            aria-hidden="true"
            className="absolute top-0 bottom-5 left-7 w-px bg-border md:left-8"
          />
          <ArrowDown
            aria-hidden="true"
            className="absolute bottom-0 left-7 size-5 -translate-x-1/2 text-muted-foreground md:left-8"
          />

          <ol>
            {PROCESS_STEPS.map((step, index) => (
              <li
                key={step.title}
                className="relative flex gap-5 pb-12 last:pb-0 md:gap-7"
              >
                <span
                  aria-hidden="true"
                  className="relative w-14 shrink-0 bg-background text-center text-4xl font-black tracking-tight md:w-16 md:text-5xl"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <h3 className="text-xl font-semibold tracking-tight md:text-2xl">
                    {step.title}
                  </h3>
                  <p className="mt-2 max-w-[62ch] leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-10">
          <Link
            href="/contact-us"
            className={buttonVariants({ variant: "default", size: "lg" })}
          >
            Tell us about your project
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
