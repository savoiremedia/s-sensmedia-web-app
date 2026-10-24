import Image from "next/image";
import Reveal from "@/components/Reveal";
import {
  PLANNING_IMAGE,
  WHY_CHOOSE,
} from "@/lib/constant/social-media-optimization";

export default function WhyChooseSmo() {
  return (
    <section className="border-t py-16 md:px-10 md:py-20">
      <Reveal>
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-x-14">
          <div className="relative aspect-4/5 overflow-hidden rounded-4xl border border-border bg-muted lg:col-span-5">
            <Image
              src={PLANNING_IMAGE.src}
              alt={PLANNING_IMAGE.alt}
              fill
              sizes="(max-width: 1024px) 92vw, 40vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-linear-to-t from-foreground/15 to-transparent"
            />
          </div>

          <div className="lg:col-span-7">
            <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight">
              Why choose S-Sense Media for SMO
            </h2>

            <div className="mt-8">
              {WHY_CHOOSE.map(({ title, description }) => (
                <div key={title} className="border-t border-border py-6">
                  <h3 className="text-lg font-medium tracking-tight">
                    {title}
                  </h3>
                  <p className="mt-1 max-w-3xl leading-relaxed text-muted-foreground">
                    {description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
