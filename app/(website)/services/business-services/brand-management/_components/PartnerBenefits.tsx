import Image from "next/image";
import Reveal from "@/components/Reveal";
import { BENEFITS, IDENTITY_RAIL } from "@/lib/constant/brand-management";

export default function PartnerBenefits() {
  return (
    <section className="border-t py-16 md:px-10 md:py-20">
      <Reveal>
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-x-14">
          <div className="lg:sticky lg:top-10 lg:col-span-4">
            <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight">
              Benefits of partnering with us
            </h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
              What working with S-Sense Media actually gives you.
            </p>

            <div className="relative mt-6 hidden aspect-4/5 overflow-hidden rounded-4xl border border-border bg-muted/40 lg:block">
              <Image
                src={IDENTITY_RAIL.src}
                alt={IDENTITY_RAIL.alt}
                fill
                sizes="30vw"
                className="object-cover object-top"
              />
            </div>
          </div>

          <dl className="lg:col-span-8">
            {BENEFITS.map(({ title, description }) => (
              <div
                key={title}
                className="border-t border-border py-6 first:border-t-0 first:pt-0"
              >
                <dt className="text-lg font-medium tracking-tight">{title}</dt>
                <dd className="mt-1 max-w-3xl leading-relaxed text-muted-foreground">
                  {description}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Reveal>
    </section>
  );
}
