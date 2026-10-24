import Reveal from "@/components/Reveal";
import { DIFFERENTIATORS } from "@/lib/constant/social-media-marketing";

export default function DifferentiatorSheet() {
  return (
    <section className="border-t py-16 md:px-10 md:py-20">
      <Reveal>
        <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight">
          What sets us apart
        </h2>

        <dl className="mt-10 ">
          {DIFFERENTIATORS.map(({ label, description }) => (
            <div
              key={label}
              className="grid gap-1 border-t border-border py-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)] md:gap-12"
            >
              <dt className="text-lg font-medium tracking-tight">{label}</dt>
              <dd className="max-w-[62ch] leading-relaxed text-muted-foreground">
                {description}
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
