import Reveal from "@/components/Reveal";
import { WHY_CHOOSE } from "@/lib/constant/graphic-designing";

export default function WhyChoosePane() {
  return (
    <section className="border-t py-16 md:px-10 md:py-20">
      <Reveal>
        <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight">
          Why choose S-Sense Media
        </h2>
        <p className="mt-4 max-w-[58ch] leading-relaxed text-muted-foreground">
          Pretty is the floor. These are the outcomes we design for.
        </p>

        <div className="mt-10 grid  border-t border-border md:grid-cols-2">
          {WHY_CHOOSE.map(({ title, description }, index) => (
            <div
              key={title}
              className={`border-b border-border py-8 md:py-10 ${
                index % 2 === 0
                  ? "md:border-r md:border-border md:pr-10"
                  : "md:pl-10"
              }`}
            >
              <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
              <p className="mt-2 max-w-[46ch] leading-relaxed text-muted-foreground">
                {description}
              </p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
