import { Halftone, Squiggle } from "@/app/(website)/_components/Doodles";
import ParallaxImage from "@/components/ParallaxImage";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import { FORMATS, TIMELINE_IMAGE } from "@/lib/constant/graphic-designing";

const SIZES = [
  "text-2xl",
  "text-4xl",
  "text-3xl",
  "text-5xl",
  "text-2xl",
  "text-3xl",
  "text-4xl",
  "text-3xl",
];

export default function FormatSpecimen() {
  return (
    <section
      className="relative border-t py-16 md:px-10 md:py-20"
      aria-label="Everything we design and edit"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none"
      >
        <Halftone className="absolute top-10 right-[7%] hidden size-16 text-primary/15 lg:block" />
      </div>

      <ScrollStagger className="relative">
        <ScrollStaggerItem y={20}>
          <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight text-balance">
            Everything we design and edit
          </h2>
          <p className="mt-4 max-w-[58ch] leading-relaxed text-muted-foreground">
            From the first logo to the final cut - it all ships from one team.
          </p>
          <Squiggle aria-hidden="true" className="mt-5 w-40 text-primary" />
        </ScrollStaggerItem>

        {/* Distinct moment: formats cascade in one by one, like a type specimen */}
        <div className="mt-10 flex flex-wrap items-baseline gap-x-10 gap-y-4 font-semibold tracking-tight">
          {FORMATS.map((format, index) => (
            <ScrollStaggerItem
              key={format}
              y={16}
              className="motion-safe:transition-transform motion-safe:duration-300 hover:-translate-y-0.5"
            >
              <span
                className={`${SIZES[index % SIZES.length]} ${
                  index % 2 === 0
                    ? "text-foreground"
                    : "text-muted-foreground/60"
                }`}
              >
                {format}
              </span>
            </ScrollStaggerItem>
          ))}
        </div>

        <ScrollStaggerItem y={36} className="mt-10">
          <div className="relative aspect-[12/6] overflow-hidden rounded-4xl border border-border bg-muted">
            <ParallaxImage
              src={TIMELINE_IMAGE.src}
              alt={TIMELINE_IMAGE.alt}
              className="size-full"
              sizes="(max-width: 768px) 100vw, 80vw"
              amount={8}
            />
          </div>
        </ScrollStaggerItem>
      </ScrollStagger>
    </section>
  );
}
