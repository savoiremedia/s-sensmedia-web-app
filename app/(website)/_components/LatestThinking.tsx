import Link from "next/link";
import { connection } from "next/server";
import Reveal from "@/components/Reveal";
import RollingText from "@/components/RollingText";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import ScrollShape from "@/components/ScrollShape";
import { getPublicBlogData } from "@/lib/blogs/public";
import { formatBlogDate } from "@/lib/utils";
import { DoodleLayer, Orbit, Sparkle } from "./Doodles";

export default async function LatestThinking() {
  // Reads live DB data (incl. `new Date()` for scheduled posts) — streams
  // behind the homepage Suspense boundary instead of blocking prerender.
  await connection();
  const { posts } = await getPublicBlogData();
  const latest = posts.slice(0, 3);

  return (
    <section className="relative border-t py-16 md:px-10 md:py-20">
      <DoodleLayer>
        <Orbit className="doodle-drift absolute -top-8 right-4 hidden size-24 text-primary/20 lg:block" />
        <ScrollShape
          rotate={38}
          drift={0.05}
          className="absolute top-1/2 left-[42%] hidden size-4 text-primary/40 md:block"
        >
          <Sparkle className="doodle-drift size-full" />
        </ScrollShape>
        <Sparkle
          className="doodle-drift absolute bottom-8 right-1/3 hidden size-3 text-foreground/20 md:block"
          style={{ animationDelay: "1.2s" }}
        />
      </DoodleLayer>
      <Reveal y={20}>
        <div className="relative flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-[clamp(1.75rem,3.5vw,2.75rem)] leading-tight font-semibold tracking-tight">
            Latest thinking.
          </h2>
          <Link
            href="/blogs"
            className="group inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-primary"
          >
            <RollingText className="w-auto">All articles</RollingText>
            <span
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
            >
              →
            </span>
          </Link>
        </div>
      </Reveal>

      <ScrollStagger className="mt-10 border-b border-border md:mt-14">
        <ul>
          {latest.map((post) => (
            <li key={post.slug} className="border-t border-border">
              <ScrollStaggerItem>
                <Link
                  href={`/blogs/${post.slug}`}
                  className="group -mx-3 flex flex-wrap items-baseline gap-x-6 gap-y-1 rounded-xl px-3 py-5 outline-none transition-colors hover:bg-muted/40 focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <time
                    dateTime={post.date}
                    className="w-24 shrink-0 text-xs tabular-nums text-muted-foreground"
                  >
                    {formatBlogDate(post.date)}
                  </time>
                  <span className="min-w-0 flex-1 basis-64 text-lg leading-snug font-medium tracking-tight underline-offset-4 group-hover:underline">
                    {post.title}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {post.category}
                  </span>
                </Link>
              </ScrollStaggerItem>
            </li>
          ))}
        </ul>
      </ScrollStagger>
    </section>
  );
}
