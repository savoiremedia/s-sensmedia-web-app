"use client";

import Image from "next/image";
import { Sparkle } from "@/app/(website)/_components/Doodles";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import { cn } from "@/lib/utils";

type CaseStudyCoverProps = {
  src: string;
  alt: string;
  client: string;
  year: string;
  images?: { src: string; alt: string }[];
 
  hoverScroll?: boolean;
};

export default function CaseStudyCover({
  src,
  alt,
  client,
  year,
  images,
  hoverScroll = false,
}: CaseStudyCoverProps) {
  const all = images && images.length > 0 ? images : [{ src, alt }];
  const isTwo = all.length === 2;

  return (
    <ScrollStagger className="mx-auto mt-12 max-w-5xl md:mt-16">
      <ScrollStaggerItem>
        <div className="relative rounded-[2rem] bg-[#132B3F] p-2 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.45)]">
          <div
            className={cn(
              "relative overflow-hidden rounded-[1.6rem] bg-muted grid gap-2",
              all.length === 1 && "grid-cols-1 aspect-16/10 sm:aspect-16/9",
              isTwo && "grid-cols-1 aspect-auto",
              all.length === 3 &&
                "grid-cols-2 aspect-4/3 sm:aspect-16/9 [&>*:first-child]:col-span-2",
              all.length === 4 && "grid-cols-2 aspect-4/3 sm:aspect-16/9",
            )}
          >
            {all.map((img, i) => (
              <div
                key={`${img.src}-${i}`}
                className={cn(
                  "group/scroll relative overflow-hidden rounded-xl",
                  isTwo
                    ? i === 0
                      ? "aspect-16/9 sm:aspect-video md:aspect-[21/9]"
                      : "aspect-16/10 sm:aspect-16/9 md:aspect-[21/9]"
                    : "min-h-[180px] sm:min-h-[220px]",
                )}
              >
                {hoverScroll ? (
                  <Image
                    src={img.src}
                    alt={img.alt}
                    width={1200}
                    height={1800}
                    priority={i === 0}
                    sizes="(min-width: 1024px) 80vw, 100vw"
                    className="absolute inset-x-0 top-0 h-[180%] w-full object-cover object-top transition-transform duration-[4000ms] ease-in-out group-hover/scroll:-translate-y-[44.44%] group-focus-within/scroll:-translate-y-[44.44%] motion-reduce:transition-none motion-reduce:group-hover/scroll:translate-y-0"
                  />
                ) : (
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    priority={i === 0}
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className="object-cover object-top"
                  />
                )}
                <div
                  aria-hidden="true"
                  className={cn(
                    "hero-dots hero-dots--light absolute inset-0 opacity-20",
                    hoverScroll && "pointer-events-none",
                  )}
                />
              </div>
            ))}

            <span className="absolute top-4 left-4 inset-auto inline-flex -rotate-2 items-center gap-2 rounded-full bg-[#FF8A5C] px-3.5 py-1.5 text-[0.65rem] font-extrabold tracking-[0.16em] text-white uppercase shadow-md">
              <Sparkle className="size-3" />
              {client}
            </span>

            <span className="absolute right-4 bottom-4 inline-flex rotate-1 items-center rounded-full border-2 border-dashed border-[#FFF4DE]/60 bg-[#132B3F]/80 px-3.5 py-1.5 text-[0.65rem] font-extrabold tracking-[0.16em] text-[#FFF4DE] uppercase backdrop-blur-xs">
              {year} · Verified
            </span>
          </div>
        </div>
      </ScrollStaggerItem>
    </ScrollStagger>
  );
}
