"use client";

import { DoodleLayer, Heart, Star } from "@/app/(website)/_components/Doodles";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import { NETWORK_CATEGORIES } from "@/lib/constant/influencer-marketing";

export type TheNetworkData = {
  heading: string;
  description: string;
  categories: typeof NETWORK_CATEGORIES;
};

export const DEFAULT_DATA: TheNetworkData = {
  heading: "A network across industries and platforms",
  description:
    "We work with a diverse range of influencers — from micro-creators with loyal niche followings to established voices — so the right one exists for your audience, whatever you sell. The best company in Ambernath for influencer campaigns.",
  categories: NETWORK_CATEGORIES,
};

export default function TheNetwork({
  data = DEFAULT_DATA,
}: {
  data?: TheNetworkData;
}) {
  const { heading, description, categories } = data;
  return (
    <section className="relative overflow-hidden border-t py-16 md:px-10 md:py-20 bg-[#FFFDF8]">
      <DoodleLayer>
        <Star
          aria-hidden="true"
          className="absolute top-10 left-[8%] hidden size-12 text-[#FFD84D]/20 lg:block"
        />
        <Heart
          aria-hidden="true"
          className="absolute bottom-8 right-[10%] hidden size-10 text-[#FF8A5C]/15 lg:block"
        />
      </DoodleLayer>

      <ScrollStagger className="relative mx-auto max-w-3xl text-center">
        <ScrollStaggerItem y={20}>
          <h2 className="mt-5 text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight text-balance">
            {heading}
          </h2>
          <p className="mx-auto mt-4 max-w-xl leading-relaxed text-muted-foreground">
            {description}
          </p>
        </ScrollStaggerItem>

        <div className="mt-10 flex max-w-5xl flex-wrap items-baseline justify-center gap-x-10 gap-y-3">
          {categories.map((category, i) => (
            <ScrollStaggerItem key={category} y={16}>
              <span
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[clamp(1rem,2.5vw,1.5rem)] font-bold tracking-tight shadow-md ${i % 3 === 0 ? "rotate-[-1deg] bg-[#FF8A5C] text-white" : i % 3 === 1 ? "rotate-[1deg] bg-[#FFD84D] text-[#132B3F]" : "rotate-[2deg] bg-[#132B3F] text-[#FFF4DE]"}`}
              >
                <Star aria-hidden="true" className="size-3 opacity-70" />
                {category}
              </span>
            </ScrollStaggerItem>
          ))}
        </div>
      </ScrollStagger>
    </section>
  );
}
