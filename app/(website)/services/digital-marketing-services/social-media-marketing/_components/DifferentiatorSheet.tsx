"use client";

import { FaRegComment, FaRegHeart, FaShareSquare } from "react-icons/fa";
import CountUp from "@/app/(website)/_components/CountUp";
import { DoodleLayer, Heart, Star } from "@/app/(website)/_components/Doodles";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import {
  DIFF_META,
  DIFFERENTIATORS,
} from "@/lib/constant/social-media-marketing";

const AVATARS = [
  "bg-[#FF8A5C] text-white",
  "bg-[#132B3F] text-[#FFF4DE]",
  "bg-[#FFD84D] text-[#132B3F]",
  "bg-[#FF8A5C]/85 text-white",
];

export type DifferentiatorSheetData = {
  avatarInitial: string;
  brandName: string;
  handle: string;
  threadLabel: string;
  chipLabel: string;
  heading: string;
  pinnedLikes: string;
  differentiators: typeof DIFFERENTIATORS;
  meta: typeof DIFF_META;
  replyLabel: string;
  shareLabel: string;
};

export const DEFAULT_DATA: DifferentiatorSheetData = {
  avatarInitial: "S",
  brandName: "S-Sense Media",
  handle: "@ssensemedia",
  threadLabel: "Pinned · Strategy thread",
  chipLabel: "Why us",
  heading: "What sets us apart",
  pinnedLikes: "4,318",
  differentiators: DIFFERENTIATORS,
  meta: DIFF_META,
  replyLabel: "Reply",
  shareLabel: "Share",
};

export default function DifferentiatorSheet({
  data = DEFAULT_DATA,
}: {
  data?: DifferentiatorSheetData;
}) {
  const {
    avatarInitial,
    brandName,
    handle,
    threadLabel,
    chipLabel,
    heading,
    pinnedLikes,
    differentiators,
    meta: diffMeta,
    replyLabel,
    shareLabel,
  } = data;
  return (
    <section className="relative overflow-hidden border-t py-16 md:px-10 md:py-20 bg-[#FFFDF8]">
      <DoodleLayer>
        <Star
          aria-hidden="true"
          className="absolute top-10 left-[7%] hidden size-12 text-[#FFD84D]/20 lg:block"
        />
        <Heart
          aria-hidden="true"
          className="absolute bottom-10 right-[8%] hidden size-10 text-[#FF8A5C]/15 lg:block"
        />
      </DoodleLayer>

      <ScrollStagger className="relative mx-auto max-w-4xl">
        <ScrollStaggerItem y={24}>
          <article className="mt-6 overflow-hidden rounded-3xl border-2 border-[#132B3F]/10 bg-white shadow-sm">
            <div className="flex items-center gap-3 px-6 pt-5">
              <span
                aria-hidden="true"
                className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-black text-white ring-2 ring-primary/50"
              >
                {avatarInitial}
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold tracking-tight">
                  {brandName}
                  <span className="ml-1.5 font-medium text-muted-foreground">
                    {handle}
                  </span>
                </p>
                <p className="text-[0.7rem] text-muted-foreground">
                  {threadLabel}
                </p>
              </div>
              <span
                aria-hidden="true"
                className="ml-auto inline-flex rotate-2 items-center rounded-full bg-[#FFD84D] px-2.5 py-1 text-[0.6rem] font-extrabold uppercase tracking-wider text-[#132B3F] shadow-sm"
              >
                {chipLabel}
              </span>
            </div>
            <p className="px-6 pt-4 text-lg font-bold leading-snug tracking-tight sm:text-xl">
              {heading}
            </p>
            <div className="flex items-center gap-4 border-t border-dashed border-[#132B3F]/10 mt-4 px-6 py-3 text-[0.7rem] font-bold text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <FaRegHeart
                  aria-hidden="true"
                  className="size-4 fill-[#FF8A5C] text-[#FF8A5C]"
                />
                <CountUp value={pinnedLikes} />
              </span>
              <span className="inline-flex items-center gap-1.5">
                <FaRegComment aria-hidden="true" className="size-4" />
                {differentiators.length}
              </span>
              <FaShareSquare aria-hidden="true" className="size-4 ml-auto" />
            </div>
          </article>
        </ScrollStaggerItem>

        <div className="relative mt-6 pl-1">
          <span
            aria-hidden="true"
            className="absolute left-8 top-4 bottom-4 w-px border-l-2 border-dashed border-[#132B3F]/15"
          />
          {differentiators.map(({ label, description }, i) => {
            const meta = diffMeta[i % diffMeta.length];
            return (
              <ScrollStaggerItem key={label} y={18}>
                <div className="group relative flex gap-3.5 rounded-2xl px-2 py-3.5 transition-colors duration-300 hover:bg-white motion-reduce:transition-none sm:px-3">
                  <span
                    aria-hidden="true"
                    className={`relative z-10 flex size-9 shrink-0 items-center justify-center rounded-full text-[0.6rem] font-black ring-4 ring-[#FFFDF8] ${AVATARS[i % AVATARS.length]}`}
                  >
                    {label.charAt(0).toUpperCase()}
                  </span>

                  <div className="min-w-0 flex-1">
                    <p className="flex flex-wrap items-baseline gap-x-2 text-sm">
                      <span className="font-bold tracking-tight">{handle}</span>
                      <span className="text-[0.7rem] text-muted-foreground">
                        {meta.time}
                      </span>
                    </p>
                    <p className="mt-0.5 font-medium leading-snug tracking-tight">
                      {label}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {description}
                    </p>

                    <div className="mt-2 flex items-center gap-4 text-[0.68rem] font-bold text-muted-foreground">
                      <span className="inline-flex items-center gap-1.5 transition-colors group-hover:text-[#FF8A5C] motion-reduce:transition-none">
                        <FaRegHeart
                          aria-hidden="true"
                          className="size-3.5 fill-current"
                        />
                        <CountUp value={meta.likes} duration={1} />
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <FaRegComment aria-hidden="true" className="size-3.5" />
                        {replyLabel}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <FaShareSquare
                          aria-hidden="true"
                          className="size-3.5"
                        />
                        {shareLabel}
                      </span>
                    </div>
                  </div>
                </div>
              </ScrollStaggerItem>
            );
          })}
        </div>
      </ScrollStagger>
    </section>
  );
}
