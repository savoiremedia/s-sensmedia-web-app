import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { buttonVariants } from "@/components/ui/button";
import { CREATOR_IMAGE, MATCH } from "@/lib/constant/influencer-marketing";

export default function MatchBand() {
  return (
    <section className="border-t py-16 md:px-10 md:py-20">
      <Reveal>
        <div className="rounded-4xl bg-foreground px-6 py-14 md:px-12 md:py-16">
          <div className="grid items-start gap-6 md:grid-cols-2 md:gap-10">
            <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight text-background">
              Strategically matched.
            </h2>
            <div className="md:justify-self-end">
              <p className="max-w-[46ch] leading-relaxed text-background/70">
                {MATCH.caption}
              </p>
              <Link
                href="/contact-us"
                className={buttonVariants({ size: "lg", className: "mt-6" })}
              >
                Get a free trial
              </Link>
            </div>
          </div>

          <div className="mt-14 flex flex-col items-center gap-5 md:flex-row md:justify-center md:gap-0">
            <span className="rounded-full border border-background/30 px-5 py-2.5 text-base font-medium text-background md:text-lg">
              {MATCH.left}
            </span>

            <div
              aria-hidden="true"
              className="h-10 w-px bg-background/25 md:h-px md:w-12 lg:w-32"
            />

            <div className="flex flex-col items-center gap-3">
              <div className="relative size-24 overflow-hidden rounded-full ring-2 ring-primary sm:size-32 md:size-40">
                <Image
                  src={CREATOR_IMAGE.src}
                  alt={CREATOR_IMAGE.alt}
                  fill
                  sizes="(max-width: 640px) 96px, (max-width: 768px) 128px, 160px"
                  className="object-cover"
                />
              </div>
              <span className="text-sm font-semibold text-primary md:text-base">
                {MATCH.overlap}
              </span>
            </div>

            <div
              aria-hidden="true"
              className="h-10 w-px bg-background/25 md:h-px md:w-12 lg:w-32"
            />

            <span className="rounded-full border border-background/30 px-5 py-2.5 text-base font-medium text-background md:text-lg">
              {MATCH.right}
            </span>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
