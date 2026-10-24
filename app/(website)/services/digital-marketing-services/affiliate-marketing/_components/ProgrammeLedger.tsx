import Reveal from "@/components/Reveal";
import { PERKS, PROGRAMME } from "@/lib/constant/affiliate-marketing";

const GROUPS = [
  { label: "The programme", items: PROGRAMME },
  { label: "The perks", items: PERKS },
];

export default function ProgrammeLedger() {
  return (
    <section className="border-t py-16 md:px-10 md:py-20">
      <Reveal>
        <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight">
          Why partners choose us
        </h2>

        <div className="mt-10 grid  gap-10 lg:grid-cols-2 lg:gap-16">
          {GROUPS.map(({ label, items }) => (
            <div key={label}>
              <h3 className="text-sm font-medium text-muted-foreground">
                {label}
              </h3>
              <dl className="mt-4">
                {items.map(({ title, description }) => (
                  <div
                    key={title}
                    className="border-t border-border py-5 first:border-t-0 first:pt-0"
                  >
                    <dt className="font-medium tracking-tight">{title}</dt>
                    <dd className="mt-1 max-w-[52ch] text-sm leading-relaxed text-muted-foreground">
                      {description}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
