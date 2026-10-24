import Reveal from "@/components/Reveal";
import { REFERRAL_RULES, REFERRAL_STEPS } from "@/lib/constant/refer";

export default function HowItWorks() {
  const lastIndex = REFERRAL_STEPS.length - 1;

  return (
    <section className="border-t  py-16 md:px-10 md:py-20">
      <Reveal>
        <div className="mx-auto max-w-5xl">
          <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight">
            How it works
          </h2>
          <p className="mt-3 max-w-[62ch] leading-relaxed text-muted-foreground">
            It takes about a minute on your end - the rest is on us.
          </p>

          <ol className="mt-12 grid gap-y-10 md:grid-cols-3 md:gap-x-10">
            {REFERRAL_STEPS.map((step, index) => (
              <li key={step.title} className="relative">
                <div
                  className={`flex items-center ${
                    index < lastIndex ? "md:-mr-10" : ""
                  }`}
                >
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-foreground text-sm font-semibold text-background">
                    {index + 1}
                  </span>
                  {index < lastIndex && (
                    <span
                      aria-hidden="true"
                      className="hidden h-px flex-1 bg-border md:block"
                    />
                  )}
                </div>
                <h3 className="mt-5 text-lg font-semibold tracking-tight">
                  {step.title}
                </h3>
                <p className="mt-2 max-w-[42ch] text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>

          <div className="mt-14 max-w-3xl border-t pt-8">
            <h3 className="text-sm font-semibold">The fine print</h3>
            <ul className="mt-4 list-disc space-y-2 pl-4 text-sm leading-relaxed text-muted-foreground">
              {REFERRAL_RULES.map((rule) => (
                <li key={rule}>{rule}</li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
