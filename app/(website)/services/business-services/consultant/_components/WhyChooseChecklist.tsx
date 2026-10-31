import { CheckCheck } from "lucide-react";
import { PlusGrid, Sparkle } from "@/app/(website)/_components/Doodles";
import ParallaxImage from "@/components/ParallaxImage";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import { CONSULTANT_PORTRAIT, WHY_CHOOSE } from "@/lib/constant/consultant";

export default function WhyChooseChecklist() {
  return (
    <section
      className="relative border-t py-16 md:px-10 md:py-20"
      aria-label="Why choose S-Sense Media"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none"
      >
        <PlusGrid className="absolute bottom-8 left-4 hidden size-14 text-primary/10 lg:block" />
        <Sparkle
          aria-hidden="true"
          className="doodle-drift absolute top-14 right-[7%] hidden size-4 text-[#FF8A5C]/50 md:block"
        />
      </div>

      <div className="relative grid items-start gap-10 lg:grid-cols-8 lg:gap-x-14">
        <div className="lg:col-span-3">
          <ScrollStagger>
            <ScrollStaggerItem y={20}>
              <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight text-balance">
                Why choose S-Sense Media
              </h2>
            </ScrollStaggerItem>
            <ScrollStaggerItem y={20}>
              <p className="mt-4 max-w-[58ch] leading-relaxed text-muted-foreground">
                Qualities you&rsquo;ll feel from the first call, not just the
                first deliverable.
              </p>
            </ScrollStaggerItem>
          </ScrollStagger>

          <div className="relative mt-8 aspect-square max-w-md overflow-hidden rounded-4xl border border-border bg-muted/40 lg:max-w-none">
            <ParallaxImage
              src={CONSULTANT_PORTRAIT.src}
              alt={CONSULTANT_PORTRAIT.alt}
              className="size-full"
              sizes="(max-width: 1024px) 92vw, 40vw"
              amount={10}
              imageClassName="object-top"
            />
          </div>
        </div>

        <ul className="grid gap-y-8 self-center lg:col-span-5">
          {WHY_CHOOSE.map(({ title, description }) => (
            <ScrollStaggerItem key={title} y={24} className="list-none">
              <li className="group flex items-start gap-3">
                <CheckCheck
                  aria-hidden="true"
                  strokeWidth={1.5}
                  className="mt-0.5 shrink-0 text-primary transition-transform duration-300 ease-out group-hover:scale-110 motion-reduce:transition-none"
                />
                <div>
                  <p className="font-medium">{title}</p>
                  <p className="mt-0.5 max-w-[52ch] text-sm leading-relaxed text-muted-foreground">
                    {description}
                  </p>
                </div>
              </li>
            </ScrollStaggerItem>
          ))}
        </ul>
      </div>
    </section>
  );
}
