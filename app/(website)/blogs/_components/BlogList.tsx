import { ArrowUpRight, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import {
  type BlogPost,
  filterBlogPosts,
  firstSearchParam,
  formatBlogDate,
  getBlogCategories,
  getBlogTags,
} from "@/lib/constant/blogs";
import { cn } from "@/lib/utils";

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

type ActiveFilter = {
  kind: string;
  label: string;
  clearHref: string;
  key: string;
};

export default async function BlogList({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const query = await searchParams;
  const category = firstSearchParam(query.category);
  const tag = firstSearchParam(query.tag);
  const posts = filterBlogPosts({ category, tag });

  const activeCategory = category
    ? getBlogCategories().find((item) => item.slug === category)
    : undefined;
  const activeTag = tag
    ? getBlogTags().find((item) => item.slug === tag)
    : undefined;

  const filters: ActiveFilter[] = [];
  if (category) {
    filters.push({
      key: `category-${category}`,
      kind: "category",
      label: activeCategory?.name ?? category,
      clearHref: tag ? `/blogs?tag=${encodeURIComponent(tag)}` : "/blogs",
    });
  }
  if (tag) {
    filters.push({
      key: `tag-${tag}`,
      kind: "tag",
      label: activeTag?.name ?? tag,
      clearHref: category
        ? `/blogs?category=${encodeURIComponent(category)}`
        : "/blogs",
    });
  }

  if (posts.length === 0) {
    return (
      <div>
        <FilterBar filters={filters} count={0} />
        <div className="rounded-4xl border border-dashed border-border px-6 py-14 text-center">
          <p className="text-lg font-medium tracking-tight">
            Nothing written here yet.
          </p>
          <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
            We haven't covered this one yet - clear the filter to see every
            article.
          </p>
          <Link
            href="/blogs"
            className={cn(
              buttonVariants({ variant: "outline", size: "sm" }),
              "mt-6",
            )}
          >
            Show all articles
          </Link>
        </div>
      </div>
    );
  }

  const [lead, ...rest] = posts;

  return (
    <div>
      <FilterBar filters={filters} count={posts.length} />

      <article>
        <Link href={`/blogs/${lead.slug}`} className="group block">
          <span className="relative block aspect-16/10 w-full overflow-hidden rounded-4xl bg-muted sm:aspect-video">
            <Image
              src={lead.cover.src}
              alt={lead.cover.alt}
              fill
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
            />
          </span>
          <span className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2">
            <time
              dateTime={lead.date}
              className="text-xs tabular-nums text-muted-foreground"
            >
              {formatBlogDate(lead.date)}
            </time>
            <span className="rounded-full border border-border px-2.5 py-0.5 text-xs font-medium">
              {lead.category}
            </span>
            <span className="text-xs text-muted-foreground">
              {lead.readTime}
            </span>
          </span>
          <h2 className="mt-3 text-[clamp(1.5rem,2.8vw,2.35rem)] leading-[1.1] font-semibold tracking-tight text-balance">
            <span className="group-hover:underline group-hover:decoration-1 group-hover:underline-offset-[6px]">
              {lead.title}
            </span>
          </h2>
          <span className="mt-3 block max-w-xl text-[0.95rem] leading-relaxed text-muted-foreground">
            {lead.excerpt}
          </span>
          <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium">
            Read article
            <ArrowUpRight
              aria-hidden="true"
              className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
            />
          </span>
        </Link>
      </article>

      <ul className="mt-12 border-t border-border">
        {rest.map((post) => (
          <IndexRow key={post.slug} post={post} />
        ))}
      </ul>
    </div>
  );
}

function FilterBar({
  filters,
  count,
}: {
  filters: ActiveFilter[];
  count: number;
}) {
  if (filters.length === 0) return null;

  return (
    <div className="mb-8 flex flex-wrap items-center gap-x-3 gap-y-2">
      <p className="text-sm text-muted-foreground">
        Showing{" "}
        <span className="font-medium tabular-nums text-foreground">
          {count}
        </span>{" "}
        {count === 1 ? "article" : "articles"} in
      </p>
      {filters.map((filter) => (
        <Link
          key={filter.key}
          href={filter.clearHref}
          aria-label={`Clear ${filter.kind} filter`}
          className="inline-flex items-center gap-1.5 rounded-full border border-foreground bg-foreground px-3 py-1 text-xs font-medium text-background"
        >
          {filter.label}
          <X aria-hidden="true" className="size-3.5" />
        </Link>
      ))}
    </div>
  );
}

function IndexRow({ post }: { post: BlogPost }) {
  return (
    <li className="border-b border-border">
      <Link
        href={`/blogs/${post.slug}`}
        className="group flex gap-4 py-6 sm:gap-6"
      >
        <span className="relative block aspect-4/3 w-24 shrink-0 overflow-hidden rounded-2xl bg-muted sm:w-36">
          <Image
            src={post.cover.src}
            alt=""
            fill
            sizes="(min-width: 640px) 144px, 96px"
            className="object-cover"
          />
        </span>
        <span className="block min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <time
              dateTime={post.date}
              className="text-xs tabular-nums text-muted-foreground"
            >
              {formatBlogDate(post.date)}
            </time>
            <span className="rounded-full border border-border px-2 py-0.5 text-[0.7rem] font-medium">
              {post.category}
            </span>
          </span>
          <span className="mt-1.5 block text-base leading-snug font-medium tracking-tight group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4 sm:text-lg">
            {post.title}
          </span>
          <span className="mt-1.5 line-clamp-2 block max-w-xl text-sm leading-relaxed text-muted-foreground">
            {post.excerpt}
          </span>
        </span>
      </Link>
    </li>
  );
}
