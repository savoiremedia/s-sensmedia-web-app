"use client";

import {
  Heart as HeartIcon,
  MessageCircle,
  MoreHorizontal,
  Send,
} from "lucide-react";
import { DoodleLayer, Heart, Star } from "@/app/(website)/_components/Doodles";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import { WHY_CHOOSE } from "@/lib/constant/influencer-marketing";

const ACCENTS = [
  { avatar: "bg-[#FF8A5C] text-white", chip: "bg-[#FF8A5C]/10 text-[#FF8A5C]" },
  {
    avatar: "bg-[#132B3F] text-[#FFF4DE]",
    chip: "bg-[#132B3F]/10 text-[#132B3F]",
  },
  {
    avatar: "bg-[#FFD84D] text-[#132B3F]",
    chip: "bg-[#FFD84D]/25 text-[#132B3F]",
  },
];

export type WhyChooseData = {
  eyebrow: string;
  heading: string;
  avatarInitials: string;
  brandName: string;
  cardMeta: string;
  items: typeof WHY_CHOOSE;
};

export const DEFAULT_DATA: WhyChooseData = {
  eyebrow: "@ssensemedia",
  heading: "Why choose S-Sense Media",
  avatarInitials: "SS",
  brandName: "S-Sense Media",
  cardMeta: "@ssensemedia · sponsored",
  items: WHY_CHOOSE,
};

export default function WhyChoose({
  data = DEFAULT_DATA,
}: {
  data?: WhyChooseData;
}) {
  const { eyebrow, heading, avatarInitials, brandName, cardMeta, items } = data;
  return (
    <section className="relative overflow-hidden border-t py-16 md:px-10 md:py-20 bg-white">
      <DoodleLayer>
        <Star
          aria-hidden="true"
          className="absolute top-8 left-[5%] hidden size-12 text-[#FF8A5C]/15 lg:block"
        />
        <Heart
          aria-hidden="true"
          className="absolute bottom-8 right-[8%] hidden size-10 text-[#FFD84D]/15 lg:block"
        />
      </DoodleLayer>
      <ScrollStagger className="relative">
        <ScrollStaggerItem y={20}>
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-sm font-semibold text-muted-foreground">
              {eyebrow}
            </span>
          </div>
          <h2 className="mt-5 text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight text-balance">
            {heading}
          </h2>
        </ScrollStaggerItem>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {items.map(({ title, description, hashtag, likes }, index) => (
            <ScrollStaggerItem key={title} y={22}>
              <article
                className={`group flex h-full flex-col overflow-hidden rounded-3xl border-2 border-[#132B3F]/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#FF8A5C]/40 hover:shadow-lg motion-reduce:transition-none ${
                  index === 1 ? "md:mt-8" : index === 2 ? "md:mt-4" : ""
                }`}
              >
                <div className="flex items-center gap-3 px-5 pt-5">
                  <span
                    aria-hidden="true"
                    className={`flex size-9 shrink-0 items-center justify-center rounded-full text-xs font-extrabold ${ACCENTS[index % ACCENTS.length].avatar}`}
                  >
                    {avatarInitials}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold tracking-tight text-foreground">
                      {brandName}
                    </p>
                    <p className="truncate text-[0.7rem] font-medium text-muted-foreground">
                      {cardMeta}
                    </p>
                  </div>
                  <MoreHorizontal
                    aria-hidden="true"
                    className="size-4 shrink-0 text-muted-foreground"
                  />
                </div>

                <div className="flex flex-1 flex-col gap-2 px-5 pt-4 pb-3">
                  <h3 className="text-lg font-bold leading-snug tracking-tight">
                    {title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {description}
                  </p>
                </div>

                <div className="flex items-center gap-3 border-t border-dashed border-[#132B3F]/10 px-5 py-3">
                  <span className="inline-flex items-center gap-1.5 text-[0.7rem] font-bold text-foreground">
                    <HeartIcon
                      aria-hidden="true"
                      className="size-4 fill-[#FF8A5C] text-[#FF8A5C] transition-transform group-hover:scale-110 motion-reduce:transition-none"
                    />
                    {likes}
                  </span>
                  <MessageCircle
                    aria-hidden="true"
                    className="size-4 text-muted-foreground"
                  />
                  <Send
                    aria-hidden="true"
                    className="size-4 text-muted-foreground"
                  />
                  <span
                    className={`ml-auto inline-flex -rotate-2 items-center gap-1 rounded-full px-2.5 py-1 text-[0.65rem] font-extrabold shadow-sm transition-transform group-hover:rotate-0 motion-reduce:transition-none ${ACCENTS[index % ACCENTS.length].chip}`}
                  >
                    {hashtag}
                  </span>
                </div>
              </article>
            </ScrollStaggerItem>
          ))}
        </div>
      </ScrollStagger>
    </section>
  );
}
