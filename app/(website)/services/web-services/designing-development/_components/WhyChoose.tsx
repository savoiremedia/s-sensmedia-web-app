import Reveal from "@/components/Reveal";
import { WHY_CHOOSE } from "@/lib/constant/designing-development";

export default function WhyChoose() {
  return (
    <section className="py-16 md:py-20">
      <Reveal>
        <div className="rounded-4xl bg-foreground px-6 py-14 text-background md:px-12 md:py-16">
          <div className="grid items-end gap-5 md:grid-cols-2 md:gap-12">
            <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight">
              Three things
              <br />
              we hold to
            </h2>
            <p className="max-w-lg leading-relaxed text-background/70">
              The story, the engineering and the person who answers afterwards -
              what each one changes about the site you end up with.
            </p>
          </div>

          <ul className="mt-12 border-t border-background/15">
            {WHY_CHOOSE.map(({ title, description }) => (
              <li
                key={title}
                className="grid gap-3 border-b border-background/15 py-7 md:grid-cols-2 md:gap-12"
              >
                <h3 className="max-w-sm text-[clamp(1.25rem,1.8vw,1.5rem)] leading-tight font-medium tracking-tight">
                  {title}
                </h3>
                <p className="max-w-xl leading-relaxed text-background/70">
                  {description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
