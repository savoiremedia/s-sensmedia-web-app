import Image from "next/image";
import Reveal from "@/components/Reveal";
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
    <section className="border-t py-16 md:px-10 md:py-20">
      <Reveal>
        <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight">
          Everything we design and edit
        </h2>
        <p className="mt-4 max-w-[58ch] leading-relaxed text-muted-foreground">
          From the first logo to the final cut - it all ships from one team.
        </p>

        <div className="mt-10 flex  flex-wrap items-baseline gap-x-10 gap-y-4 font-semibold tracking-tight">
          {FORMATS.map((format, index) => (
            <span
              key={format}
              className={`${SIZES[index % SIZES.length]} ${
                index % 2 === 0 ? "text-foreground" : "text-muted-foreground/60"
              }`}
            >
              {format}
            </span>
          ))}
        </div>

        <div className="relative mt-10 aspect-[12/6] overflow-hidden rounded-4xl ">
          <Image
            src={TIMELINE_IMAGE.src}
            alt={TIMELINE_IMAGE.alt}
            fill
            sizes="(max-width: 768px) 100vw, 80vw"
            className="object-cover"
          />
        </div>
      </Reveal>
    </section>
  );
}
