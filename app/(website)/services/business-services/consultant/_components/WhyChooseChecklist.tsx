import { CheckCheck } from "lucide-react";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import { CONSULTANT_PORTRAIT, WHY_CHOOSE } from "@/lib/constant/consultant";

export default function WhyChooseChecklist() {
  return (
    <section className="border-t py-16 md:px-10 md:py-20">
      <Reveal>
        <div className="grid items-start gap-10 lg:grid-cols-8 lg:gap-x-14">
          <div className="lg:col-span-3">
            <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight">
              Why choose S-Sense Media
            </h2>
            <p className="mt-4 max-w-[58ch] leading-relaxed text-muted-foreground">
              Qualities you&rsquo;ll feel from the first call, not just the
              first deliverable.
            </p>

            <div className="relative mt-8 aspect-square max-w-md overflow-hidden rounded-4xl border border-border bg-muted/40 lg:max-w-none">
              <Image
                src={CONSULTANT_PORTRAIT.src}
                alt={CONSULTANT_PORTRAIT.alt}
                fill
                sizes="(max-width: 1024px) 92vw, 40vw"
                className="object-cover object-top"
              />
            </div>
          </div>

          <ul className="grid gap-y-10 lg:col-span-5 self-center">
            {WHY_CHOOSE.map(({ title, description }) => (
              <li key={title} className="flex items-start gap-3">
                <CheckCheck aria-hidden="true" strokeWidth={1.5} />
                <div>
                  <p className="font-medium">{title}</p>
                  <p className="mt-0.5 max-w-[52ch] text-sm leading-relaxed text-muted-foreground">
                    {description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
