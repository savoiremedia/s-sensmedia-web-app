import {
  DoodleLayer,
  Orbit,
  PlusGrid,
  SketchArrow,
  Sparkle,
  Squiggle,
} from "@/app/(website)/_components/Doodles";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import ScrollShape from "@/components/ScrollShape";
import { WHY_CHOOSE } from "@/lib/constant/designing-development";

export type WhyChooseData = {
  headingTop: string;
  headingBottom: string;
  description: string;
  items: typeof WHY_CHOOSE;
};

export const DEFAULT_DATA: WhyChooseData = {
  headingTop: "Three things",
  headingBottom: "we hold to",
  description:
    "The story, the engineering and the person who answers afterwards - the best company in Ambernath for website designing & development.",
  items: WHY_CHOOSE,
};

export default function WhyChoose({
  data = DEFAULT_DATA,
}: {
  data?: WhyChooseData;
}) {
  const { headingTop, headingBottom, description, items } = data;
  return (
    <section
      className="relative overflow-hidden border-t py-16 md:py-20"
      aria-label="Why choose S-Sense Media"
    >
      <div className="relative overflow-hidden rounded-4xl bg-foreground px-6 py-14 text-background md:px-12 md:py-16">
        <DoodleLayer>
          <Orbit className="doodle-drift absolute -top-6 right-4 hidden size-28 text-background/10 lg:block" />
          <PlusGrid className="absolute bottom-6 left-6 hidden size-14 text-background/8 xl:block" />
          <ScrollShape
            rotate={34}
            drift={0.06}
            className="absolute top-10 right-[22%] hidden size-5 text-[#FFD84D]/70 md:block"
          >
            <Sparkle className="doodle-drift size-full" />
          </ScrollShape>
        </DoodleLayer>

        <div className="relative grid items-end gap-5 md:grid-cols-2 md:gap-12">
          <div>
            <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-black tracking-tight text-balance">
              {headingTop}
              <br />
              {headingBottom}
            </h2>
            <Squiggle aria-hidden="true" className="mt-4 w-32 text-[#FFD84D]" />
          </div>
          <p className="max-w-lg leading-relaxed text-background/70">
            {description}
          </p>
        </div>

        <ScrollStagger
          gap={0.1}
          className="relative mt-12 border-t border-background/15"
        >
          {items.map(({ title, description }, index) => (
            <ScrollStaggerItem
              key={title}
              y={26}
              className="group relative border-b border-background/15"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[#FFD84D] transition-transform duration-500 ease-out motion-safe:group-hover:scale-x-100 motion-reduce:transition-none"
              />
              <div className="grid gap-3 py-7 md:grid-cols-2 md:gap-12">
                <div className="flex items-baseline gap-4">
                  <span className="text-[clamp(2rem,4vw,2.75rem)] leading-none font-black tracking-tighter text-background/15 transition-colors duration-500 group-hover:text-[#FFD84D] motion-reduce:transition-none">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="max-w-sm text-xl leading-tight font-bold tracking-tight transition-transform duration-300 ease-out motion-safe:group-hover:translate-x-1 md:text-2xl">
                    {title}
                  </h3>
                </div>
                <div className="relative">
                  <p className="max-w-xl leading-relaxed text-background/70">
                    {description}
                  </p>
                  <span
                    aria-hidden="true"
                    className="absolute -top-2 right-0 hidden size-7 -translate-x-2 text-[#FFD84D] opacity-0 transition-all duration-500 motion-safe:group-hover:translate-x-0 motion-safe:group-hover:opacity-100 motion-reduce:translate-x-0 motion-reduce:opacity-100 motion-reduce:transition-none lg:block"
                  >
                    <SketchArrow className="size-full" />
                  </span>
                </div>
              </div>
            </ScrollStaggerItem>
          ))}
        </ScrollStagger>
      </div>
    </section>
  );
}
