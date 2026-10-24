import Image from "next/image";
import Reveal from "@/components/Reveal";
import { CATEGORIES, PARTNER_IMAGE } from "@/lib/constant/affiliate-marketing";

export default function ProgrammeIntro() {
  return (
    <section className="border-t py-16 md:px-10 md:py-20">
      <Reveal>
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-x-14">
          <div className="lg:col-span-7">
            <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight">
              A programme with range
            </h2>
            <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
              Whether you&rsquo;re a seasoned marketer or just starting, we
              equip you with the tools and support to maximize your earning
              potential - with affiliate programs across industries.
            </p>

            <ul className="mt-6 flex flex-wrap gap-3">
              {CATEGORIES.map((category) => (
                <li
                  key={category}
                  className="rounded-full border border-border  border-b-4 px-4 py-1.5 text-sm font-medium"
                >
                  {category}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-4xl border border-border bg-muted lg:col-span-5">
            <Image
              src={PARTNER_IMAGE.src}
              alt={PARTNER_IMAGE.alt}
              fill
              sizes="(max-width: 1024px) 92vw, 40vw"
              className="object-cover"
            />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
