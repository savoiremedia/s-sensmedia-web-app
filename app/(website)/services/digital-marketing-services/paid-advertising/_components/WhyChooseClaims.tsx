import Reveal from "@/components/Reveal";
import { CLAIMS } from "@/lib/constant/paid-advertising";
import { cn } from "@/lib/utils";

export default function WhyChooseClaims() {
  return (
    <section className="border-t py-16 md:px-10 md:py-20">
      <Reveal>
        <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight">
          Why choose S-Sense Media
        </h2>
        <p className="mt-4 max-w-[58ch] leading-relaxed text-muted-foreground">
          Three things you can hold us to on every campaign we run.
        </p>

        <ul className="mt-12 grid  border-t border-border md:grid-cols-3">
          {CLAIMS.map(({ title, description }, index) => (
            <li
              key={title}
              className={cn(
                "py-8 md:py-10",
                index > 0 &&
                  "border-t border-border md:border-t-0 md:border-l md:border-border md:pl-10",
                index < CLAIMS.length - 1 && "md:pr-10",
              )}
            >
              <h3 className="max-w-[18ch] text-[clamp(1.25rem,1.8vw,1.5rem)] leading-tight font-medium tracking-tight">
                {title}
              </h3>
              <p className="mt-3 max-w-[46ch] leading-relaxed text-muted-foreground">
                {description}
              </p>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
