import ParallaxImage from "@/components/ParallaxImage";
import Reveal from "@/components/Reveal";
import { IDENTITY_BAND, POSITIONING } from "@/lib/constant/brand-management";
import PositioningRings from "./PositioningRings";

export default function PositioningStatement() {
  return (
    <section className="relative border-t py-16 md:px-10 md:py-20">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <PositioningRings className="absolute right-0 top-0 size-40 text-primary/15 lg:size-64" />
      </div>

      <Reveal className="relative">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-x-14">
          <h2 className="text-[clamp(1.75rem,3.5vw,2.75rem)] leading-[1.15] font-medium tracking-tight lg:col-span-8">
            {POSITIONING.statement}
          </h2>
          <p className="leading-relaxed text-muted-foreground lg:col-span-4 lg:pt-2">
            {POSITIONING.support}
          </p>
        </div>

        <div className="relative mt-12 aspect-[4/3] overflow-hidden rounded-4xl border border-border bg-muted sm:aspect-[16/9] lg:aspect-[21/9]">
          <ParallaxImage
            src={IDENTITY_BAND.src}
            alt={IDENTITY_BAND.alt}
            className="absolute inset-0"
            sizes="(max-width: 768px) 100vw, 90vw"
            amount={8}
          />
          {/* Subtle scrim so the photo sits calmly against the page */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-linear-to-t from-foreground/10 to-transparent"
          />
        </div>
      </Reveal>
    </section>
  );
}
