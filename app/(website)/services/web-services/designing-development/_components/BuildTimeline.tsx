import Reveal from "@/components/Reveal";
import { BUILD_PHASES } from "@/lib/constant/designing-development";

export default function BuildTimeline() {
  return (
    <section className="border-t py-16 md:px-10 md:py-20">
      <Reveal>
        <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight">
          How a build runs
        </h2>
        <p className="mt-4 max-w-[58ch] leading-relaxed text-muted-foreground">
          From the first concept through to maintenance, you always know which
          phase you're in and what happens next.
        </p>

        <ol className="relative mt-12 grid gap-10 md:grid-cols-4 md:gap-6">
          <span
            aria-hidden="true"
            className="absolute top-0 right-0 left-0 hidden h-px bg-border md:block"
          />
          {BUILD_PHASES.map(({ phase, title, description, artifact }) => (
            <li key={phase} className="relative pt-6 md:pt-8">
              <span
                aria-hidden="true"
                className="absolute top-0 left-0 size-2.5 -translate-y-1/2 rounded-full bg-foreground md:hidden"
              />
              <span
                aria-hidden="true"
                className="absolute top-0 left-0 hidden size-2.5 -translate-y-1/2 rounded-full bg-foreground md:block"
              />
              <p className="text-2xl font-black text-primary">{phase}</p>
              <h3 className="mt-2 text-[clamp(1.15rem,1.5vw,1.35rem)] leading-tight font-bold tracking-tight">
                {title}
              </h3>
              <p className="mt-3 max-w-2xs text-sm leading-relaxed text-muted-foreground">
                {description}
              </p>
              <p className="mt-4 max-w-xs border-t border-border pt-3 text-sm leading-relaxed text-muted-foreground">
                <span className="font-medium text-foreground">
                  You leave with:
                </span>{" "}
                {artifact}.
              </p>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}
