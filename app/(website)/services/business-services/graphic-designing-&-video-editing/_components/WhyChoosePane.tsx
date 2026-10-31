import { Sparkle } from "@/app/(website)/_components/Doodles";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import { WHY_CHOOSE } from "@/lib/constant/graphic-designing";

export default function WhyChoosePane() {
  return (
    <section
      className="relative border-t py-16 md:px-10 md:py-20"
      aria-label="Why choose S-Sense Media"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none"
      >
        <Sparkle
          aria-hidden="true"
          className="doodle-drift absolute top-12 right-[8%] hidden size-4 text-[#FF8A5C]/45 md:block"
        />
      </div>

      <ScrollStagger className="relative">
        <ScrollStaggerItem y={20}>
          <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight text-balance">
            Why choose S-Sense Media
          </h2>
          <p className="mt-4 max-w-[58ch] leading-relaxed text-muted-foreground">
            Pretty is the floor. These are the outcomes we design for.
          </p>
        </ScrollStaggerItem>

        <div className="mt-10 grid border-t border-border md:grid-cols-2">
          {WHY_CHOOSE.map(({ title, description }, index) => (
            <ScrollStaggerItem
              key={title}
              y={24}
              className={`border-b border-border ${
                index % 2 === 0 ? "md:border-r md:border-border" : ""
              }`}
            >
              <div
                className={`py-8 md:py-10 ${
                  index % 2 === 0 ? "md:pr-10" : "md:pl-10"
                }`}
              >
                <h3 className="text-xl font-semibold tracking-tight">
                  {title}
                </h3>
                <p className="mt-2 max-w-[46ch] leading-relaxed text-muted-foreground">
                  {description}
                </p>
              </div>
            </ScrollStaggerItem>
          ))}
        </div>
      </ScrollStagger>
    </section>
  );
}
