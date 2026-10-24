import Image from "next/image";
import Reveal from "@/components/Reveal";
import { AD_PREVIEW, POSITIONING } from "@/lib/constant/paid-advertising";

export default function AdAnatomy() {
  return (
    <section className="border-t py-16 md:px-10 md:py-20">
      <Reveal>
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-x-14">
          <div className="lg:col-span-6">
            <h2 className="text-[clamp(1.75rem,3.5vw,2.75rem)] leading-[1.15] font-medium tracking-tight">
              {POSITIONING.statement}
            </h2>
            <p className="mt-5 max-w-[54ch] leading-relaxed text-muted-foreground">
              {POSITIONING.support}
            </p>
          </div>

          <figure className="lg:col-span-6 lg:justify-self-center">
            <div className="max-w-md overflow-hidden rounded-3xl border border-border bg-background">
              <div className="flex items-center justify-between border-b border-border px-5 py-3 text-xs text-muted-foreground">
                <span>Sponsored</span>
                <span>Ad</span>
              </div>
              <div className="relative aspect-[16/9] bg-muted">
                <Image
                  src={AD_PREVIEW.image.src}
                  alt={AD_PREVIEW.image.alt}
                  fill
                  sizes="(max-width: 1024px) 92vw, 480px"
                  className="object-cover"
                />
              </div>
              <div className="px-5 py-4">
                <p className="text-xs text-muted-foreground">
                  {AD_PREVIEW.brand}
                </p>
                <p className="mt-1 font-semibold tracking-tight">
                  {AD_PREVIEW.headline}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {AD_PREVIEW.body}
                </p>
                <span className="mt-4 inline-flex rounded-full bg-primary px-4 py-1.5 text-sm font-medium text-primary-foreground">
                  {AD_PREVIEW.cta}
                </span>
              </div>
            </div>
            <figcaption className="mt-3 max-w-md text-xs text-muted-foreground">
              Example ad unit - every campaign is designed from the message
              down.
            </figcaption>
          </figure>
        </div>
      </Reveal>
    </section>
  );
}
