import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import Reveal from "@/components/Reveal";
import ScrollShape from "@/components/ScrollShape";
import {
  getPublicBlogData,
  getPublicBlogPost,
  getRelatedPublicPosts,
} from "@/lib/blogs/public";
import { sanitizePostHtml } from "@/lib/sanitize";
import { cn, formatBlogDate, slugify } from "@/lib/utils";
import {
  DoodleLayer,
  Halftone,
  Orbit,
  Sparkle,
  Squiggle,
} from "../../_components/Doodles";
import { INK_STYLES } from "../_components/inks";

type Params = Promise<{ slug: string }>;

/**
 * The slug lookup has to happen before the response starts, otherwise
 * notFound() runs after the shell is sent and the page answers 200 instead of
 * 404. That makes this segment a blocking route, which `instant = false`
 * allows.
 */
export const instant = false;

const headerBandClassName =
  "relative hero-dots overflow-hidden rounded-2xl bg-[#FFF4DE] px-6 pt-10 pb-40 md:px-10 md:pt-14";

/** Fetch a public post, treating any data-layer failure as "not found" so a
 * mistyped slug (or a temporarily unreachable database) answers 404 instead of
 * crashing with a 500 error page. */
async function resolvePublicPost(slug: string) {
  try {
    await connection();
    return await getPublicBlogPost(slug);
  } catch {
    return undefined;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug } = await params;

  const post = await resolvePublicPost(slug);
  if (!post) notFound();

  return {
    title: `${post.title} - S-Sense Media`,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: post.date,
      images: post.cover.src
        ? [{ url: post.cover.src, alt: post.cover.alt }]
        : undefined,
    },
  };
}

export default async function BlogPost({ params }: { params: Params }) {
  const { slug } = await params;

  // Resolve the post before rendering so a missing slug returns a real 404
  // (throwing inside a streamed Suspense boundary would keep the 200 status).
  const published = await resolvePublicPost(slug);
  if (!published) notFound();

  const { posts } = await getPublicBlogData();
  const related = getRelatedPublicPosts(published, posts, 3).map((item) => ({
    ...item,
    tags: item.tags.map((name, index) => ({
      name,
      slug: item.tagSlugs[index] ?? slugify(name),
    })),
  }));
  const post: RenderPost = {
    ...published,
    // Sanitised again on render — the body is editor-authored HTML and older
    // rows may predate the write-time sanitiser.
    bodyHtml: sanitizePostHtml(published.bodyHtml),
    tags: published.tags.map((name, index) => ({
      name,
      slug: published.tagSlugs[index] ?? slugify(name),
    })),
  };
  return <Article post={post} related={related} />;
}

/** Normalised shape so DB posts and legacy constant posts render identically. */
type RenderPost = {
  slug: string;
  title: string;
  description: string;
  date: string;
  readTime: string;
  category: string;
  categorySlug: string;
  tags: { name: string; slug: string }[];
  cover: { src: string; alt: string };
  bodyHtml: string;
};

function Article({
  post,
  related,
}: {
  post: RenderPost;
  related: RenderPost[];
}) {
  return (
    <article className="pb-14 md:px-10 md:pb-20">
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
              href={`/blogs?category=${post.categorySlug}`}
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
            <Squiggle aria-hidden="true" className="mt-5 w-32 text-[#FF8A5C]" />
            <p className="mt-4 max-w-[58ch] leading-relaxed text-[#132B3F]/75">
              {post.description}
            </p>
          </Reveal>
        </div>
      </header>

      <Reveal delay={0.08}>
        <div className="relative z-10 mx-auto -mt-24 max-w-5xl">
          <div className="relative rounded-[2rem] bg-white p-2 shadow-xl shadow-[#132B3F]/10 ring-1 ring-[#132B3F]/10 transition-transform duration-300 ease-out motion-safe:-rotate-1">
            <span
              aria-hidden="true"
              className="absolute -top-4 left-8 z-10 inline-flex -rotate-6 items-center rounded-md bg-[#FFD84D] px-4 py-1.5 text-[0.6rem] font-extrabold tracking-[0.18em] text-[#132B3F] uppercase shadow-md"
            >
              From the field
            </span>
            <div className="relative aspect-video overflow-hidden rounded-[1.6rem] bg-muted">
              {post.cover.src ? (
                /* biome-ignore lint/performance/noImgElement: covers can live on any host, so next/image's allow-list would reject them */
                <img
                  src={post.cover.src}
                  alt={post.cover.alt}
                  className="absolute inset-0 size-full object-cover"
                />
              ) : (
                <span
                  aria-hidden="true"
                  className="absolute inset-0 grid place-items-center text-5xl font-black text-[#132B3F]/25"
                >
                  {post.title.charAt(0).toUpperCase()}
                </span>
              )}
            </div>
          </div>
        </div>
      </Reveal>

      <div className="mx-auto mt-12 max-w-[65ch]">
        {/* Sanitised again on render — the body is editor-authored HTML. */}
        <div
          className="blog-body"
          // biome-ignore lint/security/noDangerouslySetInnerHtml: bodyHtml is sanitised at write time by savePost
          dangerouslySetInnerHTML={{ __html: post.bodyHtml }}
        />

        <div className="mt-12 border-t-2 border-dashed border-[#132B3F]/15 pt-8">
          <p className="text-[0.65rem] font-extrabold tracking-[0.2em] text-[#132B3F]/60 uppercase">
            Filed under
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {post.tags.map((tag, index) => (
              <Link
                key={tag.slug}
                href={`/blogs?tag=${tag.slug}`}
                className={cn(
                  "inline-flex items-center rounded-full px-3.5 py-1.5 text-xs font-bold shadow-md transition-transform hover:-translate-y-0.5",
                  INK_STYLES[index % INK_STYLES.length],
                  index % 2 === 0
                    ? "motion-safe:-rotate-1"
                    : "motion-safe:rotate-1",
                )}
              >
                {tag.name}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <section className="relative mx-auto mt-16 max-w-5xl overflow-hidden rounded-2xl bg-[#FFF4DE] px-6 py-10 md:px-10">
        <div
          aria-hidden="true"
          className="hero-dots hero-dots--fade absolute inset-0"
        />
        <div className="relative">
          <Reveal y={20}>
            <h2 className="flex items-center gap-3 text-[clamp(1.3rem,2.5vw,1.75rem)] leading-tight font-black tracking-tight text-[#132B3F]">
              <Sparkle aria-hidden="true" className="size-5 text-[#FF8A5C]" />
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
