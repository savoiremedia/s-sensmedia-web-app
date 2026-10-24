import Image from "next/image";
import Reveal from "@/components/Reveal";
import { WHY_CHOOSE } from "@/lib/constant/search-engine-marketing";

export default function WhyChoose() {
  return (
    <section className="border-t py-16 md:px-10 md:py-20">
      <Reveal>
        <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight">
          Why choose S-Sense Media
        </h2>
        <p className="mt-4 max-w-[58ch] leading-relaxed text-muted-foreground">
          How we work, and what you can expect once a campaign is live.
        </p>

        <ul className="mt-12 grid gap-px overflow-hidden rounded-4xl border border-border bg-border sm:grid-cols-2">
          {WHY_CHOOSE.map(({ title, description, image }) => (
            <li key={title} className="bg-background">
              <div className="relative aspect-video w-full overflow-hidden bg-muted">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="px-6 py-6 md:px-8 md:py-8">
                <h3 className="text-[clamp(1.15rem,1.5vw,1.35rem)] leading-tight font-medium tracking-tight">
                  {title}
                </h3>
                <p className="mt-3 max-w-[46ch] leading-relaxed text-muted-foreground">
                  {description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
