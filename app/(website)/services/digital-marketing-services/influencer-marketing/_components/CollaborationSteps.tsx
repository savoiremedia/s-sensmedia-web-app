import Reveal from "@/components/Reveal";
import { STEPS } from "@/lib/constant/influencer-marketing";

/** A genuine sequence - giant numerals over hairlines. */
export default function CollaborationSteps() {
  return (
    <section className="border-t py-16 md:px-10 md:py-20">
      <Reveal>
        <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight">
          How a collaboration runs
        </h2>
        <p className="mt-4  leading-relaxed text-muted-foreground">
          Four steps from first shortlist to final report - no guesswork in
          between.
        </p>

        <ol className="mt-10 grid  gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(({ number, title, description }) => (
            <li key={number} className="border-t border-border pt-5">
              <span className="block text-[clamp(2.75rem,5vw,4rem)] leading-none font-semibold tracking-tight text-muted-foreground/30">
                {number}
              </span>
              <h3 className="mt-4 text-xl font-semibold tracking-tight">
                {title}
              </h3>
              <p className="mt-2 max-w-[40ch] text-sm leading-relaxed text-muted-foreground">
                {description}
              </p>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}
