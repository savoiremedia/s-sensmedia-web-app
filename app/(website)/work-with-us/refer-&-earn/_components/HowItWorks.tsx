import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import ScrollShape from "@/components/ScrollShape";
import { REFERRAL_RULES, REFERRAL_STEPS } from "@/lib/constant/refer";
import { cn } from "@/lib/utils";
import { DoodleLayer, PlusGrid, Sparkle, Squiggle } from "@/app/(website)/_components/Doodles";

const CARD_ROTATIONS = ["-rotate-1", "rotate-1", "-rotate-2"];

export default function HowItWorks() {
  const lastIndex = REFERRAL_STEPS.length - 1;

  return (
    <section
      className="relative overflow-hidden border-t border-dashed border-[#132B3F]/20 bg-[#FFF4DE] py-16 md:px-10 md:py-20"
      aria-label="How it works"
    >
      <DoodleLayer>
        <PlusGrid className="absolute top-16 right-[6%] hidden size-14 text-[#132B3F]/10 lg:block" />
        <ScrollShape
          rotate={-32}
          drift={-0.05}
          className="absolute bottom-20 left-[5%] hidden size-5 text-[#FF8A5C]/60 md:block"
        >
          <Sparkle className="doodle-drift size-full" />
        </ScrollShape>
      </DoodleLayer>

      <ScrollStagger className="relative mx-auto max-w-5xl">
        <ScrollStaggerItem>
          <p className="inline-flex -rotate-2 items-center rounded-full border-2 border-dashed border-[#132B3F] bg-[#FFD84D] px-4 py-2 text-[0.65rem] font-extrabold tracking-[0.2em] text-[#132B3F] uppercase shadow-md">
            Three steps
          </p>
          <h2 className="mt-5 text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-black tracking-tight text-[#132B3F]">
            How it works
          </h2>
          <Squiggle aria-hidden="true" className="mt-4 w-28 text-[#FF8A5C]" />
          <p className="mt-4 max-w-[62ch] leading-relaxed text-[#132B3F]/75">
            It takes about a minute on your end - the rest is on us.
          </p>
        </ScrollStaggerItem>

        <ScrollStaggerItem>
          <ol className="mt-12 grid gap-y-10 md:grid-cols-3 md:gap-x-10">
            {REFERRAL_STEPS.map((step, index) => (
              <li key={step.title} className="relative">
                <div
                  className={cn(
                    "flex items-center",
                    index < lastIndex && "md:-mr-10",
                  )}
                >
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#132B3F] text-sm font-black text-[#FFF4DE] shadow-sm">
                    {index + 1}
                  </span>
                  {index < lastIndex && (
                    <span
                      aria-hidden="true"
                      className="hidden h-px flex-1 border-t-2 border-dashed border-[#132B3F]/30 md:block"
                    />
                  )}
                </div>
                <div
                  className={cn(
                    "motion-safe:hover:rotate-0 mt-5 rounded-[1.75rem] border-2 border-[#132B3F]/10 bg-white p-6 shadow-lg shadow-[#132B3F]/10 transition-transform duration-300 ease-out motion-reduce:transition-none",
                    CARD_ROTATIONS[index % CARD_ROTATIONS.length],
                  )}
                >
                  <h3 className="text-lg font-black tracking-tight text-[#132B3F]">
                    {step.title}
                  </h3>
                  <p className="mt-2 max-w-[42ch] text-sm leading-relaxed text-[#132B3F]/70">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </ScrollStaggerItem>

        <ScrollStaggerItem>
          <div className="mt-14 max-w-3xl rounded-[1.75rem] border-2 border-dashed border-[#132B3F]/30 bg-[#FFD84D] p-6 shadow-lg shadow-[#132B3F]/10 md:p-8">
            <h3 className="text-[0.65rem] font-bold tracking-[0.18em] text-[#132B3F]/60 uppercase">
              The fine print
            </h3>
            <ul className="mt-4 grid gap-2">
              {REFERRAL_RULES.map((rule) => (
                <li
                  key={rule}
                  className="flex gap-3 text-sm leading-relaxed text-[#132B3F]/80"
                >
                  <span aria-hidden="true" className="-mt-1.5 font-black text-[#FF8A5C]">
                    /
                  </span>
                  {rule}
                </li>
              ))}
            </ul>
          </div>
        </ScrollStaggerItem>
      </ScrollStagger>
    </section>
  );
}
