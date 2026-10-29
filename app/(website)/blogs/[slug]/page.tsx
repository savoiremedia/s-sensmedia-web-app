import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { cn } from "@/lib/utils";
import Reveal from "@/components/Reveal";
import ScrollShape from "@/components/ScrollShape";
import {
  formatBlogDate,
  getBlogPost,
  getBlogPosts,
  getRelatedPosts,
  slugify,
} from "@/lib/constant/blogs";
import {
  DoodleLayer,
  Halftone,
  Orbit,
  Sparkle,
  Squiggle,
} from "../../_components/Doodles";
import { INK_STYLES } from "../_components/inks";

type Params = Promise<{ slug: string }>;

const headerBandClassName =
  "relative hero-dots overflow-hidden rounded-2xl bg-[#FFF4DE] px-6 pt-10 pb-40 md:px-10 md:pt-14";

/**
 * Streams in while the slug-dependent article renders (see the
 * instant-navigation guide: the params access and the post lookup
 * suspend together inside the Suspense boundary).
 */
function BlogPostFallback() {
  return (
    <div
      aria-hidden="true"
      className="animate-pulse motion-reduce:animate-none"
    >
      <div className={headerBandClassName}>
        <div className="mx-auto max-w-3xl">
          <div className="h-9 w-40 rounded-full bg-[#132B3F]/10" />
          <div className="mt-6 h-4 w-56 rounded-full bg-[#132B3F]/10" />
          <div className="mt-4 h-12 w-3/4 rounded-full bg-[#132B3F]/10" />
          <div className="mt-5 h-3 w-32 rounded-full bg-[#132B3F]/10" />
          <div className="mt-4 space-y-3">
            <div className="h-4 w-full max-w-[52ch] rounded-full bg-[#132B3F]/10" />
            <div className="h-4 w-full max-w-[44ch] rounded-full bg-[#132B3F]/10" />
          </div>
        </div>
      </div>
      <div className="relative z-10 mx-auto -mt-24 aspect-16/9 max-w-5xl rounded-[2rem] bg-muted" />
      <div className="mx-auto mt-12 max-w-[65ch] space-y-4">
        {[0, 1, 2, 3].map((row) => (
          <div
            key={row}
            className="h-4 w-full rounded-full bg-muted"
          />
        ))}
      </div>
    </div>
  );
}

export async function generateStaticParams() {
  return getBlogPosts().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) {
    return { title: "Article not found - S-Sense Media" };
  }
  return {
    title: `${post.title} - S-Sense Media`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
      images: [{ url: post.cover.src, alt: post.cover.alt }],
    },
  };
}

export default function BlogPost({ params }: { params: Params }) {
  return (
    <Suspense fallback={<BlogPostFallback />}>
      <ArticleContent params={params} />
    </Suspense>
  );
}

async function ArticleContent({ params }: { params: Params }) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const related = getRelatedPosts(post, 3);

  return (
    <article className="pb-14 md:px-10 md:pb-20">
      {/* Statement band: back link, meta stickers, giant headline */}
      <header className={headerBandClassName}>
        <DoodleLayer>
          <Halftone className="absolute top-8 right-[6%] hidden size-14 text-[#FF8A5C]/25 lg:block" />
          <Orbit className="absolute right-[15%] bottom-24 hidden size-16 text-[#132B3F]/10 lg:block" />
          <ScrollShape
            rotate={32}
            drift={0.05}
            className="absolute right-[26%] bottom-32 hidden size-5 text-[#FF8A5C]/60 lg:block"
          >
            <Sparkle className="size-full" />
          </ScrollShape>
          <Sparkle
            aria-hidden="true"
            className="doodle-drift absolute top-10 left-[58%] hidden size-3 text-[#132B3F]/20 lg:block"
            style={{ animationDelay: "3.2s" }}
          />
        </DoodleLayer>

        <div className="relative mx-auto max-w-3xl">
          <Link
            href="/blogs"
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[0.65rem] font-extrabold tracking-[0.16em] text-[#132B3F] uppercase shadow-md ring-1 ring-[#132B3F]/10 transition-colors hover:bg-[#FFD84D]"
          >
            <ArrowLeft aria-hidden="true" className="size-3.5" />
            All articles
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2">
            <time
              dateTime={post.date}
              className="text-xs font-bold tracking-[0.12em] text-[#132B3F]/60 uppercase tabular-nums"
            >
              {formatBlogDate(post.date)}
            </time>
            <span
              aria-hidden="true"
              className="hidden h-1 w-1 rounded-full bg-[#132B3F]/30 sm:block"
            />
            <Link
              href={`/blogs?category=${slugify(post.category)}`}
              className="inline-flex items-center rounded-full bg-primary px-3 py-1 text-[0.65rem] font-extrabold tracking-[0.14em] text-primary-foreground uppercase shadow-sm transition-colors hover:bg-[#FF8A5C]"
            >
              {post.category}
            </Link>
            <span className="text-xs font-bold tracking-[0.12em] text-[#132B3F]/60 uppercase">
              {post.readTime}
            </span>
          </div>

          <Reveal y={20}>
            <h1 className="mt-4 text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.06] font-black tracking-tight text-balance text-[#132B3F]">
              {post.title}
            </h1>
            <Squiggle
              aria-hidden="true"
              className="mt-5 w-32 text-[#FF8A5C]"
            />
            <p className="mt-4 max-w-[58ch] leading-relaxed text-[#132B3F]/75">
              {post.excerpt}
            </p>
          </Reveal>
        </div>
      </header>

      {/* Cover pulled up over the band edge, like a pasted cut-out */}
      <Reveal delay={0.08}>
        <div className="relative z-10 mx-auto -mt-24 max-w-5xl">
          <div className="relative rounded-[2rem] bg-white p-2 shadow-xl shadow-[#132B3F]/10 ring-1 ring-[#132B3F]/10 transition-transform duration-300 ease-out motion-safe:-rotate-1">
            <span
              aria-hidden="true"
              className="absolute -top-4 left-8 z-10 inline-flex -rotate-6 items-center rounded-md bg-[#FFD84D] px-4 py-1.5 text-[0.6rem] font-extrabold tracking-[0.18em] text-[#132B3F] uppercase shadow-md"
            >
              From the field
            </span>
            <div className="relative aspect-16/9 overflow-hidden rounded-[1.6rem] bg-muted">
              <Image
                src={post.cover.src}
                alt={post.cover.alt}
                fill
                priority
                sizes="(min-width: 1024px) 80vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </Reveal>

      <div className="mx-auto mt-12 max-w-[65ch]">
        {post.body.map((block) => {
          const key =
            block.type === "list" ? block.items.join(" ") : block.text;
          if (block.type === "heading") {
            return (
              <h2
                key={key}
                className="mt-10 border-l-4 border-[#FF8A5C] pl-4 text-[clamp(1.25rem,2vw,1.55rem)] leading-tight font-bold tracking-tight text-[#132B3F] first:mt-0"
              >
                {block.text}
              </h2>
            );
          }
          if (block.type === "list") {
            return (
              <ul
                key={key}
                className="mt-5 list-disc space-y-2 pl-5 leading-relaxed text-foreground/80 marker:text-[#FF8A5C]"
              >
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            );
          }
          return (
            <p
              key={key}
              className="mt-5 leading-relaxed text-foreground/80 first:mt-0"
            >
              {block.text}
            </p>
          );
        })}

        {/* Filed-under sticker tags, alternating inks */}
        <div className="mt-12 border-t-2 border-dashed border-[#132B3F]/15 pt-8">
          <p className="text-[0.65rem] font-extrabold tracking-[0.2em] text-[#132B3F]/60 uppercase">
            Filed under
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {post.tags.map((tag, index) => (
              <Link
                key={tag}
                href={`/blogs?tag=${slugify(tag)}`}
                className={cn(
                  "inline-flex items-center rounded-full px-3.5 py-1.5 text-xs font-bold shadow-md transition-transform hover:-translate-y-0.5",
                  INK_STYLES[index % INK_STYLES.length],
                  index % 2 === 0
                    ? "motion-safe:-rotate-1"
                    : "motion-safe:rotate-1",
                )}
              >
                {tag}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Keep reading on a cream band with dashed rows */}
      <section className="relative mx-auto mt-16 max-w-5xl overflow-hidden rounded-2xl bg-[#FFF4DE] px-6 py-10 md:px-10">
        <div
          aria-hidden="true"
          className="hero-dots hero-dots--fade absolute inset-0"
        />
        <div className="relative">
          <Reveal y={20}>
            <h2 className="flex items-center gap-3 text-[clamp(1.3rem,2.5vw,1.75rem)] leading-tight font-black tracking-tight text-[#132B3F]">
              <Sparkle
                aria-hidden="true"
                className="size-5 text-[#FF8A5C]"
              />
              Keep reading
            </h2>
            <Squiggle aria-hidden="true" className="mt-3 w-28 text-[#FF8A5C]" />
          </Reveal>
          <Reveal delay={0.08}>
            <ul className="mt-6">
              {related.map((item) => (
                <li
                  key={item.slug}
                  className="border-b-2 border-dashed border-[#132B3F]/15 last:border-b-0"
                >
                  <Link
                    href={`/blogs/${item.slug}`}
                    className="group flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:gap-6"
                  >
                    <time
                      dateTime={item.date}
                      className="shrink-0 text-xs font-bold tracking-[0.12em] text-[#132B3F]/55 uppercase tabular-nums sm:w-24"
                    >
                      {formatBlogDate(item.date)}
                    </time>
                    <span className="text-base leading-snug font-bold tracking-tight text-[#132B3F] group-hover:underline group-hover:decoration-2 group-hover:decoration-[#FF8A5C] group-hover:underline-offset-4">
                      {item.title}
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="hidden size-4 shrink-0 self-center text-[#132B3F]/50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:block motion-reduce:transition-none"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
    </article>
  );
}
