"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";
import ParallaxImage from "@/components/ParallaxImage";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import { Sparkle } from "@/app/(website)/_components/Doodles";

type CaseStudyCoverProps = {
  src: string;
  alt: string;
  client: string;
  year: string;
};

export default function CaseStudyCover({
  src,
  alt,
  client,
  year,
}: CaseStudyCoverProps) {
  return (
    <ScrollStagger className="mx-auto mt-12 max-w-5xl md:mt-16">
      <ScrollStaggerItem>
        <div className="relative rounded-[2rem] bg-[#132B3F] p-2 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.45)]">
          <div className="relative aspect-16/10 overflow-hidden rounded-[1.6rem] bg-muted sm:aspect-16/9">
            <ParallaxImage
              src={src}
              alt={alt}
              amount={10}
              sizes="(min-width: 1024px) 80vw, 100vw"
              className="absolute inset-0"
            />

            <div
              aria-hidden="true"
              className="hero-dots hero-dots--light absolute inset-0 opacity-20"
            />

            <span className="absolute top-4 left-4 inline-flex -rotate-2 items-center gap-2 rounded-full bg-[#FF8A5C] px-3.5 py-1.5 text-[0.65rem] font-extrabold tracking-[0.16em] text-white uppercase shadow-md">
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
