import Reveal from "@/components/Reveal";
import { WHY_CHOOSE } from "@/lib/constant/influencer-marketing";

/** Zebra-striped rows - a table texture used nowhere else on the site. */
export default function WhyChoose() {
  return (
    <section className="border-t py-16 md:px-10 md:py-20">
      <Reveal>
        <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight">
          Why choose S-Sense Media
        </h2>

        <div className="mt-10  overflow-hidden rounded-3xl">
          {WHY_CHOOSE.map(({ title, description }, index) => (
            <div
              key={title}
              className={`grid gap-1 px-5 py-6 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.6fr)] md:gap-10 md:px-8 ${
                index % 2 === 0 ? "bg-muted/40" : ""
              }`}
            >
              <h3 className="text-lg font-medium tracking-tight">{title}</h3>
              <p className="max-w-[62ch] leading-relaxed text-muted-foreground">
                {description}
              </p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
