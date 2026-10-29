import { ArrowUpRight, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import ParallaxImage from "@/components/ParallaxImage";
import RollingText from "@/components/RollingText";
import {
  type BlogPost,
  filterBlogPosts,
  firstSearchParam,
  formatBlogDate,
  getBlogCategories,
  getBlogTags,
} from "@/lib/constant/blogs";
import { cn } from "@/lib/utils";
import { Sparkle } from "../../_components/Doodles";
import { INK_STYLES } from "./inks";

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
        <div className="relative overflow-hidden rounded-[2rem] bg-[#132B3F] px-6 py-14 text-center">
          <div
            aria-hidden="true"
            className="hero-dots hero-dots--light absolute inset-0 opacity-40"
          />
          <div className="relative">
            <Sparkle
              aria-hidden="true"
              className="doodle-drift absolute top-8 left-[12%] hidden size-4 text-[#FFD84D]/60 sm:block"
            />
            <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-[#FF8A5C] text-white shadow-md">
              <Sparkle aria-hidden="true" className="size-6" />
            </span>
            <p className="mt-5 text-lg font-black tracking-tight text-[#FFF4DE]">
              Nothing written here yet.
            </p>
            <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-[#FFF4DE]/70">
              We haven&rsquo;t covered this one yet - clear the filter to see
              every article.
            </p>
            <Link
              href="/blogs"
              className="mt-6 inline-flex items-center rounded-full bg-[#FFF4DE] px-6 py-3 text-[0.65rem] font-extrabold tracking-[0.16em] text-[#132B3F] uppercase shadow-md transition-colors hover:bg-[#FFD84D]"
            >
              Show all articles
            </Link>
          </div>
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
          {/* Lead cover as a taped sticker card with a parallax image */}
          <span className="relative block rounded-[2rem] bg-white p-2 shadow-xl shadow-[#132B3F]/10 ring-1 ring-[#132B3F]/10 transition-transform duration-300 ease-out motion-safe:-rotate-1 group-hover:rotate-0">
            <span
              aria-hidden="true"
              className="absolute -top-4 left-8 z-10 inline-flex -rotate-6 items-center rounded-md bg-[#FFD84D] px-4 py-1.5 text-[0.6rem] font-extrabold tracking-[0.18em] text-[#132B3F] uppercase shadow-md"
            >
              Latest dispatch
            </span>
            <span className="relative block aspect-16/10 w-full overflow-hidden rounded-[1.6rem] bg-muted sm:aspect-video">
              <ParallaxImage
                src={lead.cover.src}
                alt={lead.cover.alt}
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="size-full"
              />
              <span
                className={cn(
                  "absolute top-4 left-4 inline-flex items-center rounded-full px-3 py-1.5 text-[0.65rem] font-extrabold tracking-[0.16em] uppercase shadow-md",
                  INK_STYLES[0],
                )}
              >
                {lead.category}
              </span>
            </span>
          </span>
          <span className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2">
            <time
              dateTime={lead.date}
              className="text-xs font-bold tracking-[0.12em] text-[#132B3F]/60 uppercase tabular-nums"
            >
              {formatBlogDate(lead.date)}
            </time>
            <span
              aria-hidden="true"
              className="hidden h-1 w-1 rounded-full bg-[#132B3F]/30 sm:block"
            />
            <span className="text-xs font-bold tracking-[0.12em] text-[#132B3F]/60 uppercase">
              {lead.readTime}
            </span>
          </span>
          <h2 className="mt-3 text-[clamp(1.6rem,3vw,2.5rem)] leading-[1.08] font-black tracking-tight text-balance text-[#132B3F]">
            <span className="group-hover:underline group-hover:decoration-[3px] group-hover:decoration-[#FF8A5C] group-hover:underline-offset-[6px]">
              {lead.title}
            </span>
          </h2>
          <span className="mt-3 block max-w-xl text-[0.95rem] leading-relaxed text-[#132B3F]/70">
            {lead.excerpt}
          </span>
          {/* Rolling-text hover: distinct from the contact page's CTA */}
          <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold tracking-[0.08em] text-[#132B3F] uppercase">
            <RollingText className="inline-block">Read article</RollingText>
            <ArrowUpRight
              aria-hidden="true"
              className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
            />
          </span>
        </Link>
      </article>

      {/* Numbered index rows - big index numerals + ink-pad framed thumbs */}
      <ul className="mt-12">
        {rest.map((post, index) => (
          <IndexRow key={post.slug} post={post} index={index} />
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
      <p className="text-[0.65rem] font-extrabold tracking-[0.18em] text-[#132B3F]/60 uppercase">
        Showing{" "}
        <span className="tabular-nums text-[#132B3F]">{count}</span>{" "}
        {count === 1 ? "article" : "articles"} in
      </p>
      {filters.map((filter, index) => (
        <Link
          key={filter.key}
          href={filter.clearHref}
          aria-label={`Clear ${filter.kind} filter`}
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full bg-[#132B3F] px-3.5 py-1.5 text-xs font-bold text-[#FFF4DE] shadow-md transition-colors hover:bg-[#FF8A5C]",
            index % 2 === 0
              ? "motion-safe:-rotate-1"
              : "motion-safe:rotate-1",
          )}
        >
          {filter.label}
          <X aria-hidden="true" className="size-3.5" />
        </Link>
      ))}
    </div>
  );
}

function IndexRow({ post, index }: { post: BlogPost; index: number }) {
  const ink = INK_STYLES[(index + 1) % INK_STYLES.length];
  const tilt =
    index % 2 === 0 ? "motion-safe:-rotate-2" : "motion-safe:rotate-2";

  return (
    <li className="border-b-2 border-dashed border-[#132B3F]/15 last:border-b-0">
      <Link
        href={`/blogs/${post.slug}`}
        className="group flex items-start gap-4 py-6 sm:gap-5"
      >
        <span
          aria-hidden="true"
          className="hidden w-12 shrink-0 pt-3 text-3xl font-black tracking-tight text-[#132B3F]/15 tabular-nums lg:block"
        >
          {String(index + 2).padStart(2, "0")}
        </span>
        <span
          className={cn(
            "relative block aspect-4/3 w-24 shrink-0 rounded-2xl p-1.5 shadow-md transition-transform duration-300 group-hover:rotate-0 sm:w-36",
            tilt,
          )}
        >
          <span
            className={cn("absolute inset-0 rounded-2xl", ink)}
            style={{ opacity: 0.18 }}
          />
          <span className="relative block size-full overflow-hidden rounded-xl ring-2 ring-white/70">
            <Image
              src={post.cover.src}
              alt=""
              fill
              sizes="(min-width: 640px) 144px, 96px"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.06] motion-reduce:transition-none"
            />
          </span>
        </span>
        <span className="block min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <time
              dateTime={post.date}
              className="text-xs font-bold tracking-[0.12em] text-[#132B3F]/60 uppercase tabular-nums"
            >
              {formatBlogDate(post.date)}
            </time>
            <span
              className={cn(
                "rounded-full px-2.5 py-0.5 text-[0.65rem] font-extrabold tracking-[0.12em] uppercase shadow-sm",
                ink,
              )}
            >
              {post.category}
            </span>
          </span>
          <span className="mt-2 block text-base leading-snug font-bold tracking-tight text-[#132B3F] group-hover:underline group-hover:decoration-2 group-hover:decoration-[#FF8A5C] group-hover:underline-offset-4 sm:text-lg">
            {post.title}
          </span>
          <span className="mt-1.5 line-clamp-2 block max-w-xl text-sm leading-relaxed text-[#132B3F]/65">
            {post.excerpt}
          </span>
        </span>
      </Link>
    </li>
  );
}
