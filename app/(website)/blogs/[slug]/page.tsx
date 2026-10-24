import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import {
  formatBlogDate,
  getBlogPost,
  getBlogPosts,
  getRelatedPosts,
  slugify,
} from "@/lib/constant/blogs";

type Params = Promise<{ slug: string }>;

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

export default async function BlogPost({ params }: { params: Params }) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const related = getRelatedPosts(post, 3);

  return (
    <article className="pb-14 md:px-10 md:pb-20">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/blogs"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          All articles
        </Link>

        <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2">
          <time
            dateTime={post.date}
            className="text-xs tabular-nums text-muted-foreground"
          >
            {formatBlogDate(post.date)}
          </time>
          <Link
            href={`/blogs?category=${slugify(post.category)}`}
            className="rounded-full border border-border px-2.5 py-0.5 text-xs font-medium transition-colors hover:border-foreground hover:text-foreground"
          >
            {post.category}
          </Link>
          <span className="text-xs text-muted-foreground">{post.readTime}</span>
        </div>

        <Reveal y={20}>
          <h1 className="mt-4 text-[clamp(1.9rem,4.5vw,3rem)] leading-[1.08] font-semibold tracking-tight text-balance">
            {post.title}
          </h1>
          <p className="mt-4 max-w-[58ch] text-lg leading-relaxed text-muted-foreground">
            {post.excerpt}
          </p>
        </Reveal>
      </div>

      <Reveal delay={0.08}>
        <div className="relative mx-auto mt-10 aspect-[16/9] max-w-5xl overflow-hidden rounded-4xl bg-muted">
          <Image
            src={post.cover.src}
            alt={post.cover.alt}
            fill
            priority
            sizes="(min-width: 1024px) 80vw, 100vw"
            className="object-cover"
          />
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
                className="mt-10 text-[clamp(1.2rem,2vw,1.5rem)] leading-tight font-semibold tracking-tight first:mt-0"
              >
                {block.text}
              </h2>
            );
          }
          if (block.type === "list") {
            return (
              <ul
                key={key}
                className="mt-5 list-disc space-y-2 pl-5 leading-relaxed text-foreground/80"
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

        <div className="mt-12 flex flex-wrap gap-2 border-t border-border pt-8">
          {post.tags.map((tag) => (
            <Link
              key={tag}
              href={`/blogs?tag=${slugify(tag)}`}
              className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
            >
              {tag}
            </Link>
          ))}
        </div>
      </div>

      <section className="mx-auto mt-16 max-w-5xl border-t border-border pt-10">
        <Reveal y={20}>
          <h2 className="text-lg font-semibold tracking-tight">Keep reading</h2>
        </Reveal>
        <Reveal delay={0.08}>
          <ul className="mt-4">
            {related.map((item) => (
              <li
                key={item.slug}
                className="border-b border-border last:border-b-0"
              >
                <Link
                  href={`/blogs/${item.slug}`}
                  className="group flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:gap-6"
                >
                  <time
                    dateTime={item.date}
                    className="shrink-0 text-xs tabular-nums text-muted-foreground sm:w-24"
                  >
                    {formatBlogDate(item.date)}
                  </time>
                  <span className="text-base leading-snug font-medium tracking-tight group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">
                    {item.title}
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="hidden size-4 shrink-0 self-center text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:block motion-reduce:transition-none"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>
    </article>
  );
}
