import { SketchArrow, Sparkle } from "@/app/(website)/_components/Doodles";
import ParallaxImage from "@/components/ParallaxImage";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import { BENEFITS, IDENTITY_RAIL } from "@/lib/constant/brand-management";

export default function PartnerBenefits() {
  return (
    <section
      className="relative border-t py-16 md:px-10 md:py-20"
      aria-label="Benefits of partnering with us"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none"
      >
        <Sparkle
          aria-hidden="true"
          className="doodle-drift absolute top-12 right-[8%] hidden size-4 text-primary/45 md:block"
        />
      </div>

      <div className="relative grid items-start gap-10 lg:grid-cols-12 lg:gap-x-14">
        <div className="lg:sticky lg:top-10 lg:col-span-4">
          <ScrollStagger>
            <ScrollStaggerItem y={20}>
              <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight text-balance">
                Benefits of partnering with us
              </h2>
            </ScrollStaggerItem>
            <ScrollStaggerItem y={20}>
              <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
                What working with S-Sense Media actually gives you.
              </p>
            </ScrollStaggerItem>
          </ScrollStagger>

          <div className="relative mt-6 hidden aspect-4/5 overflow-hidden rounded-4xl border border-border bg-muted/40 lg:block">
            <ParallaxImage
              src={IDENTITY_RAIL.src}
              alt={IDENTITY_RAIL.alt}
              className="size-full"
              sizes="30vw"
              amount={10}
              imageClassName="object-top"
            />
          </div>
        </div>

        <dl className="lg:col-span-8">
          <ScrollStagger gap={0.06}>
            {BENEFITS.map(({ title, description }) => (
              <ScrollStaggerItem key={title} y={22}>
                <div className="group border-t border-border py-6 first:border-t-0 first:pt-0">
                  <dt className="flex items-center gap-2 text-lg font-medium tracking-tight">
                    <span>{title}</span>
                    <SketchArrow
                      aria-hidden="true"
                      className="size-5 text-primary opacity-0 transition-opacity duration-300 group-hover:opacity-70 motion-reduce:transition-none"
                    />
                  </dt>
                  <dd className="mt-1 max-w-3xl leading-relaxed text-muted-foreground">
                    {description}
                  </dd>
                </div>
              </ScrollStaggerItem>
            ))}
          </ScrollStagger>
        </dl>
      </div>
    </section>
  );
}
