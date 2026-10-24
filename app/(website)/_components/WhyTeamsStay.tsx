import Reveal from "@/components/Reveal";
import { WHY_CHOOSE_US } from "@/lib/constant/story";
import { DoodleLayer, Orbit, PlusGrid, Sparkle } from "./Doodles";

export default function WhyTeamsStay() {
  return (
    <section className="relative overflow-hidden border-t py-16 md:px-10 md:py-20">
      <DoodleLayer>
        <Orbit className="doodle-drift absolute -top-6 -right-10 size-32 text-primary/20 md:size-44" />
        <PlusGrid className="absolute bottom-4 left-0 hidden size-16 text-foreground/15 md:block" />
        <Sparkle className="doodle-drift absolute top-1/3 right-[38%] hidden size-4 text-primary/40 lg:block" />
      </DoodleLayer>
      <Reveal y={20}>
        <div className="relative max-w-2xl">
          <h2 className="text-[clamp(1.75rem,3.5vw,2.75rem)] leading-tight font-semibold tracking-tight">
            Why teams stay.
          </h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Four things that tend to make the difference.
          </p>
        </div>
      </Reveal>

      <Reveal delay={0.08}>
        <div className="mt-10 grid gap-x-12 gap-y-10 md:mt-14 md:grid-cols-2">
          {WHY_CHOOSE_US.map((reason) => (
            <div key={reason.title} className="border-t border-border pt-5">
              <h3 className="text-lg font-semibold tracking-tight">
                {reason.title}
              </h3>
              <p className="mt-2 max-w-lg leading-relaxed text-muted-foreground">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
