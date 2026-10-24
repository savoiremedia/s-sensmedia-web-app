import Image from "next/image";
import Reveal from "@/components/Reveal";
import { FEED_IMAGE, FEED_POSTS } from "@/lib/constant/social-media-marketing";
import { cn } from "@/lib/utils";

const ANCHOR_INDEX = 0;

const TILE_SPANS = [
  "sm:col-span-2 lg:col-span-2 lg:row-span-2",
  "sm:col-span-2 lg:col-span-2",
  "lg:col-span-1",
  "lg:col-span-1",
];

function PostHeader({
  icon: Icon,
  platform,
}: {
  icon: (typeof FEED_POSTS)[number]["icon"];
  platform: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <span
        aria-hidden="true"
        className={cn(
          "flex size-9 shrink-0 items-center justify-center rounded-xl text-background",
          {
            "bg-linear-to-br from-red-500 via-pink-600 to-indigo-800":
              platform === "Instagram",
            "bg-blue-500": platform === "Facebook",
            "bg-blue-400": platform === "LinkedIn",
            "bg-red-600": platform === "YouTube",
          },
        )}
      >
        <Icon className="size-4" />
      </span>
      <span className="text-sm font-medium">{platform}</span>
    </div>
  );
}

export default function FeedList() {
  return (
    <section className="border-t py-16 md:px-10 md:py-20">
      <Reveal>
        <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] leading-tight font-semibold tracking-tight">
          How we help on social media
        </h2>
        <p className="mt-4 max-w-[58ch] leading-relaxed text-muted-foreground">
          Four things a well-run presence does for your brand - the way a feed
          actually delivers them.
        </p>

        <ul className="mt-10 grid  gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FEED_POSTS.map(({ platform, icon, title, description }, index) => {
            const isAnchor = index === ANCHOR_INDEX;

            return (
              <li
                key={platform}
                className={`flex flex-col overflow-hidden rounded-3xl border border-border bg-background ${
                  TILE_SPANS[index % TILE_SPANS.length]
                }`}
              >
                {isAnchor ? (
                  <div className="relative aspect-[16/10] bg-muted">
                    <Image
                      src={FEED_IMAGE.src}
                      alt={FEED_IMAGE.alt}
                      fill
                      sizes="(max-width: 640px) 92vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                ) : null}

                <div className="flex flex-1 flex-col p-6">
                  <PostHeader icon={icon} platform={platform} />

                  <h3
                    className={
                      isAnchor
                        ? "mt-4 text-xl font-medium tracking-tight"
                        : "mt-4 text-lg font-medium tracking-tight"
                    }
                  >
                    {title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">
                    {description}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </Reveal>
    </section>
  );
}
