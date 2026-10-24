import Reveal from "@/components/Reveal";
import { BEYOND_BASES } from "@/lib/constant/search-engine-optimization";

export default function BeyondBasics() {
  return (
    <section className="border-t py-16 md:px-10 md:py-20">
      <Reveal>
        <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight">
          Beyond the basics
        </h2>
        <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
          Three specialised services, for when the fundamentals are already
          handled and you want the edge.
        </p>

        <ul className="mt-12 grid border-t border-border md:grid-cols-3">
          {BEYOND_BASES.map(({ title, detail }, index) => (
            <li
              key={title}
              className={
                index === 0
                  ? "py-8 md:py-10 md:pr-10"
                  : "border-t border-border py-8 md:border-t-0 md:border-l md:py-10 md:pl-10"
              }
            >
              <h3 className="max-w-sm text-[clamp(1.25rem,1.8vw,1.5rem)] leading-tight font-medium tracking-tight">
                {title}
              </h3>
              <p className="mt-3 max-w-lg leading-relaxed text-muted-foreground">
                {detail}
              </p>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
