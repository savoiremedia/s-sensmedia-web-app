import {
  DoodleLayer,
  Halftone,
  Sparkle,
  Squiggle,
} from "@/app/(website)/_components/Doodles";
import Reveal from "@/components/Reveal";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import { REFERRAL_RULES, REFERRAL_STEPS } from "@/lib/constant/refer";
import { cn } from "@/lib/utils";

const STEP_INKS = [
  {
    accent: "bg-[#FF8A5C] text-white",
    ghost: "text-[#FF8A5C]/20",
    numberBg: "bg-[#132B3F] text-[#FFF4DE]",
    muted: "text-white/80",
  },
  {
    accent: "bg-[#FFD84D] text-[#132B3F]",
    ghost: "text-[#FFD84D]/30",
    numberBg: "bg-[#132B3F] text-[#FFD84D]",
    muted: "text-[#132B3F]/65",
  },
  {
    accent: "bg-[#132B3F] text-[#FFF4DE]",
    ghost: "text-[#132B3F]/10",
    numberBg: "bg-[#FF8A5C] text-white",
    muted: "text-[#FFF4DE]/70",
  },
] as const;

export default function HowItWorks() {
  const _lastIndex = REFERRAL_STEPS.length - 1;

  return (
    <section
      id="how-it-works"
      className="relative overflow-x-clip border-t border-dashed border-[#132B3F]/20 md:bg-[#FFF4DE] py-16 md:px-10 md:py-24"
    >
      <DoodleLayer>
        <Halftone className="absolute top-10 right-[6%] hidden size-14 text-[#FF8A5C]/20 lg:block" />
        <Sparkle
          aria-hidden="true"
          className="doodle-drift absolute bottom-14 left-[8%] hidden size-3 text-[#132B3F]/20 lg:block"
          style={{ animationDelay: "2.4s" }}
        />
      </DoodleLayer>

      <div className="relative mx-auto max-w-5xl">
        <ScrollStagger className="max-w-2xl">
          <ScrollStaggerItem>
            <p className="inline-flex -rotate-1 items-center rounded-full border-2 border-dashed border-[#132B3F] bg-[#FFD84D] px-4 py-2 text-[0.65rem] font-extrabold tracking-[0.2em] text-[#132B3F] uppercase shadow-md">
              The programme
            </p>
            <h2 className="mt-6 text-[clamp(2rem,5vw,3.25rem)] leading-[1.05] font-black tracking-tight text-[#132B3F]">
              How it works
            </h2>
            <Squiggle aria-hidden="true" className="mt-6 w-40 text-[#FF8A5C]" />
          </ScrollStaggerItem>

          <ScrollStaggerItem>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#132B3F]/75">
              It takes about a minute on your end - the rest is on us. The best
              company in Ambernath for referral income.
            </p>
          </ScrollStaggerItem>
        </ScrollStagger>

        <ScrollStagger className="mt-14 grid gap-6 md:grid-cols-3 md:gap-6">
          {REFERRAL_STEPS.map((step, index) => {
            const ink = STEP_INKS[index % STEP_INKS.length];

            return (
              <ScrollStaggerItem key={step.title} y={40}>
                <article
                  className={cn(
                    "relative overflow-hidden rounded-[2rem] p-6 shadow-xl sm:p-7",
                    ink.accent,
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute -top-6 right-4 text-[clamp(4.5rem,9vw,6.5rem)] leading-none font-black tracking-tight",
                      ink.ghost,
                    )}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span
                    className={cn(
                      "relative flex size-11 items-center justify-center rounded-2xl text-sm font-black",
                      ink.numberBg,
                    )}
                  >
                    {index + 1}
                  </span>

                  <h3 className="relative mt-5 text-xl font-black tracking-tight text-balance">
                    {step.title}
                  </h3>
                  <p
                    className={cn(
                      "relative mt-3 text-sm leading-relaxed",
                      ink.muted,
                    )}
                  >
                    {step.description}
                  </p>

                  <Sparkle
                    aria-hidden="true"
                    className="doodle-drift absolute right-6 bottom-6 size-4 text-white/70"
                  />
                </article>
              </ScrollStaggerItem>
            );
          })}
        </ScrollStagger>

        <Reveal delay={0.12}>
          <div className="mt-14 max-w-3xl border-t border-dashed border-[#132B3F]/20 pt-8">
            <h3 className="text-sm font-black tracking-[0.18em] text-[#132B3F] uppercase">
              The fine print
            </h3>
            <ul className="mt-4 list-disc space-y-2 pl-4 text-sm leading-relaxed text-[#132B3F]/70">
              {REFERRAL_RULES.map((rule) => (
                <li key={rule}>{rule}</li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
