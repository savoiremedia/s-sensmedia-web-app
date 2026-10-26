import Reveal from "@/components/Reveal";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import ScrollShape from "@/components/ScrollShape";
import { WHY_CHOOSE_US } from "@/lib/constant/story";
import { cn } from "@/lib/utils";
import { DoodleLayer, Orbit, PlusGrid, Sparkle } from "./Doodles";

const CARD_STYLES = [
  { card: "bg-primary", ink: "text-primary-foreground", chip: "bg-white/20" },
  { card: "bg-[#FFD84D]", ink: "text-[#132B3F]", chip: "bg-[#132B3F]/10" },
  { card: "bg-[#FF8A5C]", ink: "text-white", chip: "bg-white/25" },
  { card: "bg-[#FFF0D1]", ink: "text-[#132B3F]", chip: "bg-[#132B3F]/10" },
];

const CARD_ROTATIONS = [
  "-rotate-2 group-hover/card:rotate-0",
  "rotate-1.5 group-hover/card:rotate-0",
  "rotate-1 group-hover/card:rotate-0",
  "-rotate-1.5 group-hover/card:rotate-0",
];

export default function WhyTeamsStay() {
  return (
    <section
      className="relative border-t py-16 md:px-4 md:py-20"
      aria-label="Why teams stay"
    >
      <div className="relative overflow-hidden rounded-4xl bg-foreground px-6 py-14 md:px-10 md:py-20">
        <DoodleLayer>
          <div
            aria-hidden="true"
            className="hero-dots hero-dots--light absolute inset-0"
          />
          <Orbit className="doodle-drift absolute -top-10 -right-14 size-32 text-background/10 md:size-44" />
          <PlusGrid className="absolute bottom-6 left-6 hidden size-16 text-background/10 md:block" />
          <ScrollShape
            rotate={42}
            drift={0.06}
            className="absolute top-10 right-[18%] hidden size-5 text-[#FFD84D]/60 md:block"
          >
            <Sparkle className="doodle-drift size-full" />
          </ScrollShape>
          <ScrollShape
            rotate={-36}
            drift={-0.08}
            className="absolute right-8 bottom-12 hidden size-4 text-[#FF8A5C]/60 lg:block"
          >
            <Sparkle className="doodle-drift size-full" />
          </ScrollShape>
        </DoodleLayer>

        <Reveal y={20}>
          <div className="relative max-w-2xl">
            <p className="text-lg leading-tight font-semibold tracking-tight text-balance text-[#FFD84D]">
              Why teams stay
            </p>
            <h2 className="mt-3 max-w-lg  leading-tight text-[clamp(1.75rem,3.5vw,2.75rem)] font-semibold tracking-tight text-background">
              Four things that tend to{" "}
              <span className="relative inline-block text-[#FFD84D]">
                make the difference.
              </span>
            </h2>
          </div>
        </Reveal>

        <ScrollStagger className="mt-10 md:mt-14">
          <div className="relative grid gap-5 md:grid-cols-2 md:gap-8">
            {WHY_CHOOSE_US.map((reason, index) => {
              const style = CARD_STYLES[index % CARD_STYLES.length];

              return (
                <ScrollStaggerItem key={reason.title}>
                  <div
                    className={cn(
                      "group/card relative h-full rounded-[1.75rem] p-7 shadow-lg transition-transform duration-300 ease-out md:p-9",
                      style.card,
                      style.ink,
                      CARD_ROTATIONS[index % CARD_ROTATIONS.length],
                    )}
                  >
                   
                    <h3 className="mt-4 text-xl leading-snug font-semibold tracking-tight md:text-2xl">
                      {reason.title}
                    </h3>
                    <p className="mt-3 max-w-md text-sm leading-relaxed opacity-80 md:text-base">
                      {reason.description}
                    </p>
                    <Sparkle
                      aria-hidden="true"
                      className="absolute top-6 right-6 size-5 opacity-40 transition-opacity group-hover/card:opacity-80"
                    />
                  </div>
                </ScrollStaggerItem>
              );
            })}
          </div>
        </ScrollStagger>
      </div>
    </section>
  );
}
