"use client";

import Image from "next/image";
import {
  Camera,
  DoodleLayer,
  Heart,
  Star,
} from "@/app/(website)/_components/Doodles";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import { CREATOR_IMAGE, MATCH } from "@/lib/constant/influencer-marketing";

export type MatchBandData = {
  eyebrow: string;
  heading: string;
  match: typeof MATCH;
  creatorImage: typeof CREATOR_IMAGE;
};

export const DEFAULT_DATA: MatchBandData = {
  eyebrow: "Match",
  heading: "Strategically matched.",
  match: MATCH,
  creatorImage: CREATOR_IMAGE,
};

export default function MatchBand({
  data = DEFAULT_DATA,
}: {
  data?: MatchBandData;
}) {
  const { eyebrow, heading, match, creatorImage } = data;
  return (
    <section className="relative overflow-hidden mt-10 rounded-4xl border-t py-16 md:px-10 md:py-20 bg-[#132B3F]">
      <DoodleLayer>
        <Star
          aria-hidden="true"
          className="absolute top-10 left-[7%] hidden size-14 text-[#FFD84D]/15 lg:block"
        />
        <Heart
          aria-hidden="true"
          className="absolute bottom-6 right-[10%] hidden size-12 text-[#FF8A5C]/20 lg:block"
        />
        <Camera
          aria-hidden="true"
          className="absolute top-1/3 right-[6%] hidden size-10 text-[#FFF4DE]/15 lg:block rotate-12"
        />
      </DoodleLayer>

      <ScrollStagger className="relative">
        <ScrollStaggerItem y={20}>
          <div className="rounded-4xl bg-[#132B3F] px-6 py-14 md:px-12 md:py-16 border border-[#FFF4DE]/10 shadow-2xl">
            <div className="grid items-start gap-6 md:grid-cols-2 md:gap-10">
              <div>
                <span className="inline-flex -rotate-1 items-center gap-2 rounded-full bg-[#FF8A5C] px-3 py-1.5 text-[0.65rem] font-extrabold tracking-[0.18em] text-white uppercase shadow-md">
                  <Star aria-hidden="true" className="size-3" />
                  {eyebrow}
                </span>
                <h2 className="mt-5 text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight text-[#FFF4DE]">
                  {heading}
                </h2>
              </div>
              <p className="max-w-[46ch] leading-relaxed text-[#FFF4DE]/70 md:justify-self-end">
                {match.caption}
              </p>
            </div>

            <div className="mt-14 flex flex-col items-center gap-5 md:flex-row md:justify-center md:gap-0">
              <span className="rounded-full border-2 border-dashed border-[#FFF4DE]/30 px-5 py-2.5 text-base font-extrabold text-[#FFF4DE] md:text-lg shadow-inner">
                {match.left}
              </span>
              <div
                aria-hidden="true"
                className="h-10 w-px bg-[#FFF4DE]/25 md:h-px md:w-12 lg:w-32"
              />
              <div className="group relative flex flex-col items-center gap-3">
                <div className="relative size-24 overflow-hidden rounded-full ring-[3px] ring-[#FF8A5C] ring-offset-2 ring-offset-[#132B3F] shadow-2xl sm:size-32 md:size-44 bg-[#132B3F]">
                  <Image
                    src={creatorImage.src}
                    alt={creatorImage.alt}
                    fill
                    sizes="(max-width: 640px) 96px, (max-width: 768px) 128px, 176px"
                    className="object-cover"
                  />
                </div>
                <span className="text-sm font-extrabold tracking-tight text-[#FF8A5C] md:text-base">
                  {match.overlap}
                </span>
              </div>
              <div
                aria-hidden="true"
                className="h-10 w-px bg-[#FFF4DE]/25 md:h-px md:w-12 lg:w-32"
              />
              <span className="rounded-full border-2 border-dashed border-[#FFF4DE]/30 px-5 py-2.5 text-base font-extrabold text-[#FFF4DE] md:text-lg shadow-inner">
                {match.right}
              </span>
            </div>
          </div>
        </ScrollStaggerItem>
      </ScrollStagger>
    </section>
  );
}
