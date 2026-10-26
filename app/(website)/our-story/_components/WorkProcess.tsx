import Link from "next/link";
import {
  ScrollStagger,
  ScrollStaggerItem,
} from "@/components/ScrollReveal";
import ScrollShape from "@/components/ScrollShape";
import { buttonVariants } from "@/components/ui/button";
import { PROCESS_STEPS } from "@/lib/constant/story";
import { cn } from "@/lib/utils";
import { DoodleLayer, Sparkle, SketchArrow } from "../../_components/Doodles";

/**
 * "How we work", restyled to the sticker-card composition: the four
 * steps are rotated cards with vivid number chips (fixed ink per
 * colour), straightening on hover, with a hand-drawn arrow doodle.
 */

const STEP_CHIPS = [
  "bg-primary text-primary-foreground",
  "bg-[#FFD84D] text-[#132B3F]",
  "bg-[#FF8A5C] text-white",
  "bg-foreground text-background",
];

const CARD_ROTATIONS = [
  "md:-rotate-1.5",
  "md:rotate-1",
  "md:-rotate-1",
  "md:rotate-1.5",
];

export default function WorkProcess() {
  return (
    <section
      className="relative overflow-hidden py-16 md:py-24"
      aria-label="How we work"
    >
      <DoodleLayer>
        <ScrollShape
          rotate={40}
          drift={0.06}
          className="absolute top-16 right-[6%] hidden size-5 text-[#FFD84D]/80 md:block"
        >
          <Sparkle className="doodle-drift size-full" />
        </ScrollShape>
        <ScrollShape
          rotate={-30}
          drift={-0.05}
          className="absolute bottom-24 left-[5%] hidden size-4 text-[#FF8A5C]/50 lg:block"
        >
          <Sparkle className="doodle-drift size-full" />
        </ScrollShape>
      </DoodleLayer>

      <ScrollStagger className="relative px-6 md:px-10 lg:mx-auto lg:max-w-7xl">
        <ScrollStaggerItem>
        
          <h2 className="mt-4 text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight">
            How we work
          </h2>
          <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
            Four steps from first call to real results - the same path whether
            it&rsquo;s a logo or a full launch.
          </p>
        </ScrollStaggerItem>

        <ol className="mt-10 flex flex-col gap-5">
          {PROCESS_STEPS.map((step, index) => (
            <ScrollStaggerItem key={step.title}>
              <li
                className={cn(
                  "motion-safe:hover:rotate-0 group flex items-start gap-6 rounded-[1.75rem] border border-border bg-card p-7 shadow-lg transition-transform duration-300 ease-out md:min-w-0 md:p-8",
                  index === PROCESS_STEPS.length - 1
                    ? ""
                    : CARD_ROTATIONS[index % CARD_ROTATIONS.length],
                )}
              >
                <span
                  className={cn(
                    "flex size-14 shrink-0 items-center justify-center rounded-2xl text-xl leading-none font-black tracking-tight shadow-sm md:size-16 md:text-2xl",
                    STEP_CHIPS[index % STEP_CHIPS.length],
                  )}
                  aria-hidden="true"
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
                <SketchArrow
                  aria-hidden="true"
                  className="ml-auto hidden size-9 opacity-20 transition-opacity group-hover:opacity-60 lg:block"
                />
              </li>
            </ScrollStaggerItem>
          ))}
        </ol>

        <ScrollStaggerItem>
          <div className="mt-10">
            <Link
              href="/contact-us"
              className={buttonVariants({ variant: "default", size: "lg" })}
            >
              Tell us about your project
            </Link>
          </div>
        </ScrollStaggerItem>
      </ScrollStagger>
    </section>
  );
}
