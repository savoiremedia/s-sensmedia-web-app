import Image from "next/image";
import Reveal from "@/components/Reveal";
import {
  ROI_FEATURE,
  STORE_IMAGE,
  WHY_SELECT,
} from "@/lib/constant/ecommerce-marketing";

export default function WhySelectLedger() {
  return (
    <section className="border-t py-16 md:px-10 md:py-20">
      <Reveal>
        <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight">
          Why select S-Sense Media
        </h2>

        <div className="mt-10 grid items-start gap-10 lg:grid-cols-12 lg:gap-x-14">
          <dl className="lg:col-span-7">
            {WHY_SELECT.map(({ title, description }) => (
              <div
                key={title}
                className="border-t border-border py-6 first:border-t-0 first:pt-0"
              >
                <dt className="text-lg font-medium tracking-tight">{title}</dt>
                <dd className="mt-1 max-w-[58ch] leading-relaxed text-muted-foreground">
                  {description}
                </dd>
              </div>
            ))}
          </dl>

          <div className="grid gap-6 lg:col-span-5">
            <div className="rounded-3xl bg-foreground px-6 py-8 text-background">
              <h3 className="text-xl font-semibold tracking-tight md:text-2xl">
                {ROI_FEATURE.title}
              </h3>
              <p className="mt-3 leading-relaxed text-background/70">
                {ROI_FEATURE.description}
              </p>
            </div>

            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border bg-muted">
              <Image
                src={STORE_IMAGE.src}
                alt={STORE_IMAGE.alt}
                fill
                sizes="(max-width: 1024px) 92vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
