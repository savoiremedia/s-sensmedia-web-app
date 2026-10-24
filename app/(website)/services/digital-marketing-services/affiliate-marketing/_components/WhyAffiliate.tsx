import Reveal from "@/components/Reveal";
import { WHY_AFFILIATE } from "@/lib/constant/affiliate-marketing";

export default function WhyAffiliate() {
  return (
    <section className="border-t py-16 md:px-10 md:py-20">
      <Reveal>
        <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight">
          Why affiliate marketing works
        </h2>
        <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
          The model, honestly: reach and revenue without the usual spend.
        </p>

        <div className="mt-10 grid  gap-x-14 md:grid-cols-2">
          {WHY_AFFILIATE.map(({ title, description }) => (
            <div key={title} className="border-t border-border py-6">
              <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
              <p className="mt-2 max-w-lg leading-relaxed text-muted-foreground">
                {description}
              </p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
