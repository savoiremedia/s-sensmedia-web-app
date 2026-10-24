import Reveal from "@/components/Reveal";
import { FUNNEL } from "@/lib/constant/ecommerce-marketing";

const WIDTHS = [
  "lg:max-w-full",
  "lg:max-w-[88%]",
  "lg:max-w-[74%]",
  "lg:max-w-[60%]",
];

export default function StoreJourney() {
  return (
    <section className="border-t py-16 md:px-10 md:py-20">
      <Reveal>
        <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight">
          The journey from visitor to loyal buyer
        </h2>
        <p className="mt-4 leading-relaxed text-muted-foreground">
          Every stage, handled - and every stage measured.
        </p>

        <ol className="mt-10 grid  gap-4">
          {FUNNEL.map((stage, index) => (
            <li
              key={stage.number}
              className={`${WIDTHS[index]} mx-auto w-full rounded-3xl border border-border px-6 py-6 md:px-8`}
            >
              <div className="grid gap-2 md:grid-cols-[auto_minmax(0,0.7fr)_minmax(0,1.5fr)] md:items-baseline md:gap-8">
                <span className=" font-semibold text-muted-foreground">
                  {stage.number}
                </span>
                <h3 className="text-2xl font-semibold tracking-tight">
                  {stage.title}
                </h3>
                <p className="max-w-[54ch] leading-relaxed text-muted-foreground">
                  {stage.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}
