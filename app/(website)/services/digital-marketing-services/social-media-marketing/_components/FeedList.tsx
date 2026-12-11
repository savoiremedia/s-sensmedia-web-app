"use client";

import Image from "next/image";
import {
  FaEllipsisH,
  FaPaperPlane,
  FaRegComment,
  FaRegHeart,
  FaRegPaperPlane,
} from "react-icons/fa";
import CountUp from "@/app/(website)/_components/CountUp";
import {
  DoodleLayer,
  Heart,
  Sparkle,
} from "@/app/(website)/_components/Doodles";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import {
  FEED_IMAGE,
  FEED_POSTS,
  PHONE_FEED,
} from "@/lib/constant/social-media-marketing";
import { cn } from "@/lib/utils";

const PLATFORM_CHIP: Record<string, string> = {
  Instagram: "bg-linear-to-br from-red-500 via-pink-600 to-indigo-800",
  Facebook: "bg-blue-500",
  LinkedIn: "bg-blue-400",
  YouTube: "bg-red-600",
};

export type PhoneFeedData = {
  time: string;
  label: string;
  posts: typeof PHONE_FEED;
  stickerTop: string;
  stickerBottom: string;
};

const DEFAULT_PHONE_FEED: PhoneFeedData = {
  time: "9:41",
  label: "feed",
  posts: PHONE_FEED,
  stickerTop: "Posting daily",
  stickerBottom: "Followers → fans",
};

function PhoneFeed({ data = DEFAULT_PHONE_FEED }: { data?: PhoneFeedData }) {
  const { time, label, posts, stickerTop, stickerBottom } = data;
  return (
    <div className="relative mx-auto w-full max-w-72">
      <div className="relative overflow-hidden rounded-[2.5rem] border-[10px] border-[#132B3F] bg-[#132B3F] shadow-md md:shadow-2xl">
        <div className="relative flex items-center justify-between bg-[#132B3F] px-5 pt-2 pb-1">
          <span className="text-[0.55rem] font-extrabold text-[#FFF4DE]">
            {time}
          </span>
          <span
            aria-hidden="true"
            className="absolute left-1/2 top-1 h-4 w-20 -translate-x-1/2 rounded-b-xl bg-[#132B3F]"
          />
          <span className="flex gap-1 text-[0.5rem] font-bold text-[#FFF4DE]/70">
            <span>▮▮▮</span>
            <span>100%</span>
          </span>
        </div>

        <div className="flex items-center justify-between bg-white px-4 py-2.5 border-b border-border">
          <span className="text-sm font-black tracking-tight text-[#132B3F]">
            {label}
          </span>
          <span className="flex items-center gap-2 text-[#132B3F]">
            <FaRegHeart aria-hidden="true" className="size-4" />
            <FaRegPaperPlane aria-hidden="true" className="size-4" />
          </span>
        </div>

        <div
          className="relative h-[420px] overflow-hidden bg-white motion-reduce:paused"
          style={{
            maskImage:
              "linear-gradient(to bottom, transparent, black 6%, black 92%, transparent)",
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent, black 6%, black 92%, transparent)",
          }}
        >
          <div
            aria-hidden="true"
            className="flex flex-col"
            style={{
              animation: "phone-feed 26s linear infinite",
            }}
          >
            {[...posts, ...posts].map((post, i) => (
              <article
                key={`${post.caption}-${i}`}
                className="border-b border-border px-4 py-3.5"
              >
                <div className="flex items-center gap-2">
                  <span className="flex size-7 items-center justify-center rounded-full bg-primary text-[0.55rem] font-black text-white ring-2 ring-primary/50">
                    {post.handle[1]?.toUpperCase()}
                  </span>
                  <span className="text-[0.7rem] font-bold text-foreground">
                    {post.handle}
                  </span>
                  <FaEllipsisH
                    aria-hidden="true"
                    className="ml-auto size-3 text-muted-foreground"
                  />
                </div>
                <p className="mt-2 text-[0.72rem] leading-snug text-foreground">
                  {post.caption}
                </p>
                <div className="mt-2 flex items-center gap-3 text-[#FF8A5C]">
                  <FaRegHeart aria-hidden="true" className="size-3.5" />
                  <FaRegComment aria-hidden="true" className="size-3.5" />
                  <FaPaperPlane aria-hidden="true" className="size-3.5" />
                  <span className="ml-auto text-[0.6rem] font-extrabold tabular-nums text-muted-foreground">
                    ♥ {post.likes}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="flex justify-center bg-white py-2">
          <span
            aria-hidden="true"
            className="h-1 w-24 rounded-full bg-[#132B3F]/30"
          />
        </div>
      </div>

      <span
        aria-hidden="true"
        className="absolute -top-4 right-0 md:-right-4 inline-flex rotate-6 items-center gap-1.5 rounded-full bg-[#FFD84D] px-3 py-1.5 text-[0.6rem] font-extrabold uppercase tracking-wider text-[#132B3F] shadow-md"
      >
        <Sparkle className="size-3 text-[#FF8A5C]" /> {stickerTop}
      </span>
      <span
        aria-hidden="true"
        className="absolute -bottom-4 left-0 md:-left-4 inline-flex -rotate-3 items-center gap-1.5 rounded-full bg-[#FF8A5C] px-3 py-1.5 text-[0.6rem] font-extrabold uppercase tracking-wider text-white shadow-md"
      >
        <Heart className="size-3" /> {stickerBottom}
      </span>
    </div>
  );
}

export type FeedListData = {
  eyebrow: string;
  heading: string;
  description: string;
  posts: typeof FEED_POSTS;
  feedImage: typeof FEED_IMAGE;
  followLabel: string;
  phoneFeed: PhoneFeedData;
};

export const DEFAULT_DATA: FeedListData = {
  eyebrow: "how we help on social media",
  heading: "Four things a well-run presence does for your brand",
  description:
    "As the best company in Ambernath for social media marketing, we build the daily rhythm that keeps brands visible.",
  posts: FEED_POSTS,
  feedImage: FEED_IMAGE,
  followLabel: "Follow",
  phoneFeed: DEFAULT_PHONE_FEED,
};

export default function FeedList({
  data = DEFAULT_DATA,
}: {
  data?: FeedListData;
}) {
  const {
    eyebrow,
    heading,
    description,
    posts,
    feedImage,
    followLabel,
    phoneFeed,
  } = data;
  return (
    <section className="relative overflow-hidden border-t py-16 md:px-10 md:py-20 bg-white">
      <DoodleLayer>
        <Heart
          aria-hidden="true"
          className="absolute top-10 right-[6%] hidden size-12 text-[#FF8A5C]/15 lg:block"
        />
        <Sparkle
          aria-hidden="true"
          className="absolute bottom-10 left-[5%] hidden size-10 text-[#FFD84D]/20 lg:block"
        />
      </DoodleLayer>

      <ScrollStagger className="relative">
        <ScrollStaggerItem y={20}>
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-sm font-semibold text-muted-foreground">
              {eyebrow}
            </span>
          </div>
          <h2 className="mt-5 text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight">
            {heading}
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">
            {description}
          </p>
        </ScrollStaggerItem>

        <div className="mt-10 gap-10 grid items-start  lg:grid-cols-12">
          <ScrollStaggerItem y={30} className="lg:col-span-4">
            <PhoneFeed data={phoneFeed} />
          </ScrollStaggerItem>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {posts.map(
              (
                {
                  platform,
                  icon: Icon,
                  title,
                  description,
                  handle,
                  likes,
                  hashtags,
                },
                index,
              ) => (
                <ScrollStaggerItem key={platform} y={22}>
                  <article className="group flex h-full flex-col overflow-hidden rounded-3xl border-2 border-[#132B3F]/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#FF8A5C]/40 hover:shadow-lg motion-reduce:transition-none">
                    {index === 0 ? (
                      <div className="relative aspect-video bg-muted">
                        <Image
                          src={feedImage.src}
                          alt={feedImage.alt}
                          fill
                          sizes="(max-width: 1024px) 92vw, 40vw"
                          className="object-cover"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 flex items-center justify-center"
                        >
                          <span className="flex size-12 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none">
                            <FaPaperPlane className="ml-0.5 size-5" />
                          </span>
                        </span>
                      </div>
                    ) : null}

                    <div className="flex items-center gap-3 px-5 pt-4">
                      <span
                        aria-hidden="true"
                        className={cn(
                          "flex size-9 shrink-0 items-center justify-center rounded-xl text-background",
                          PLATFORM_CHIP[platform] ?? "bg-[#132B3F]",
                        )}
                      >
                        <Icon className="size-4" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-bold tracking-tight">
                          {platform}
                        </p>
                        <p className="truncate text-[0.7rem] text-muted-foreground">
                          {handle}
                        </p>
                      </div>
                      <span className="inline-flex items-center rounded-full bg-[#132B3F] px-3 py-1 text-[0.6rem] font-extrabold uppercase tracking-wider text-[#FFF4DE] transition-colors duration-300 group-hover:bg-[#FF8A5C] motion-reduce:transition-none">
                        {followLabel}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col gap-1.5 px-5 pt-3 pb-3">
                      <h3 className="text-base font-bold leading-snug tracking-tight sm:text-lg">
                        {title}
                      </h3>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {description}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 border-t border-dashed border-[#132B3F]/10 px-5 py-3">
                      <span className="inline-flex items-center gap-1.5 text-[0.7rem] font-bold">
                        <FaRegHeart
                          aria-hidden="true"
                          className="size-4 fill-[#FF8A5C] text-[#FF8A5C] transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none"
                        />
                        <CountUp value={likes} />
                      </span>
                      <FaRegComment
                        aria-hidden="true"
                        className="size-4 text-muted-foreground"
                      />
                      <FaPaperPlane
                        aria-hidden="true"
                        className="size-4 text-muted-foreground"
                      />
                      <span className="ml-auto truncate text-[0.65rem] font-extrabold text-[#FF8A5C]">
                        {hashtags[0]}
                      </span>
                    </div>
                  </article>
                </ScrollStaggerItem>
              ),
            )}
          </div>
        </div>
      </ScrollStagger>
    </section>
  );
}
