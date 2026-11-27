import { ArrowUpRight, X } from "lucide-react";
import Link from "next/link";
import RollingText from "@/components/RollingText";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import TypingText from "@/components/TypingText";
import type { PublicBlogPost, PublicTaxonomy } from "@/lib/blogs/public";
import { firstSearchParam, formatBlogDate } from "@/lib/constant/blogs";
import { cn } from "@/lib/utils";
import { Sparkle } from "../../_components/Doodles";
import BlogFilterSelect from "./BlogFilterSelect";
import { INK_STYLES } from "./inks";

type ActiveFilter = {
  kind: string;
  label: string;
  clearHref: string;
  key: string;
};

const STACK_BASE_REM = 7;
const STACK_STEP_REM = 0.25;

export default function BlogList({
  posts,
  categories,
  tags,
  query,
}: {
  posts: PublicBlogPost[];
  categories: PublicTaxonomy[];
  tags: PublicTaxonomy[];
  query: { [key: string]: string | string[] | undefined };
}) {
  const category = firstSearchParam(query.category);
  const tag = firstSearchParam(query.tag);
  const filtered = posts.filter((post) => {
    if (category && post.categorySlug !== category) return false;
    if (tag && !post.tagSlugs.includes(tag)) return false;
    return true;
  });

  const activeCategory = category
    ? categories.find((item) => item.slug === category)
    : undefined;
  const activeTag = tag ? tags.find((item) => item.slug === tag) : undefined;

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

  if (filtered.length === 0) {
    return (
      <div>
        <BlogFilterSelect
          categories={categories}
          tags={tags}
          activeCategory={activeCategory?.slug}
          activeTag={activeTag?.slug}
        />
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

  const sections = categories
    .map((item, sectionIndex) => ({
      category: item,
      sectionIndex,
      posts: filtered.filter((post) => post.categorySlug === item.slug),
    }))
    .filter((section) => section.posts.length > 0);

  let cardsBefore = 0;
  const sectionsWithDepth = sections.map((section) => {
    const start = cardsBefore;
    cardsBefore += section.posts.length;
    return { ...section, startIndex: start };
  });

  return (
    <div>
      <BlogFilterSelect
        categories={categories}
        tags={tags}
        activeCategory={activeCategory?.slug}
        activeTag={activeTag?.slug}
      />
      <FilterBar filters={filters} count={filtered.length} />
      {sectionsWithDepth.map((section) => (
        <CategorySection
          key={section.category.slug}
          category={section.category.name}
          posts={section.posts}
          sectionIndex={section.sectionIndex}
          startIndex={section.startIndex}
        />
      ))}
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
    <div className="mb-10 flex flex-wrap items-center gap-x-3 gap-y-2">
      <p className="text-[0.65rem] font-extrabold tracking-[0.18em] text-[#132B3F]/60 uppercase">
        Showing <span className="tabular-nums text-[#132B3F]">{count}</span>{" "}
        {count === 1 ? "article" : "articles"} in
      </p>
      {filters.map((filter, index) => (
        <Link
          key={filter.key}
          href={filter.clearHref}
          aria-label={`Clear ${filter.kind} filter`}
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full bg-[#132B3F] px-3.5 py-1.5 text-xs font-bold text-[#FFF4DE] shadow-md transition-colors hover:bg-[#FF8A5C]",
            index % 2 === 0 ? "motion-safe:-rotate-1" : "motion-safe:rotate-1",
          )}
        >
          {filter.label}
          <X aria-hidden="true" className="size-3.5" />
        </Link>
      ))}
    </div>
  );
}

function CategorySection({
  category,
  posts,
  sectionIndex,
  startIndex,
}: {
  category: string;
  posts: PublicBlogPost[];
  sectionIndex: number;
  startIndex: number;
}) {
  const ink = INK_STYLES[sectionIndex % INK_STYLES.length];

  return (
    <ScrollStagger className="mt-20 first:mt-0 lg:mt-28">
      <ScrollStaggerItem className="flex flex-wrap items-center gap-4 lg:gap-6">
        <h2 className="text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[0.95] font-black tracking-tight text-[#132B3F]">
          <TypingText speed={0.09}>{category}</TypingText>
        </h2>
        <span
          className={cn(
            "inline-flex rotate-2 items-center rounded-full px-3 py-1.5 text-[0.65rem] font-extrabold tracking-[0.16em] uppercase shadow-md",
            ink,
          )}
        >
          <span className="rounded-full bg-white/25 px-2 py-0.5 tabular-nums">
            {posts.length}
          </span>
        </span>
        <span
          aria-hidden="true"
          className="hidden min-w-6 flex-1 border-b-2 border-dashed border-[#132B3F]/15 sm:block"
        />
        <Sparkle
          aria-hidden="true"
          className="doodle-drift hidden size-4 text-[#FF8A5C]/70 sm:block"
          style={{ animationDelay: `${sectionIndex * 0.8}s` }}
        />
      </ScrollStaggerItem>

      <ul className="mt-8 grid grid-cols-1 gap-6 lg:mt-10 lg:grid-cols-2 lg:gap-16">
        {posts.map((post, i) => {
          const isLone = posts.length % 2 === 1 && i === posts.length - 1;
          const depth = startIndex + Math.floor(i / 2);

          return (
            <li
              key={post.slug}
              className={cn("sticky", isLone ? "lg:col-span-2" : "")}
              style={{
                top: `calc(${STACK_BASE_REM + depth * STACK_STEP_REM}rem)`,
              }}
            >
              <BlogCard post={post} index={depth} wide={isLone} />
            </li>
          );
        })}
      </ul>
    </ScrollStagger>
  );
}

function BlogCard({
  post,
  index,
  wide = false,
}: {
  post: PublicBlogPost;
  index: number;
  wide?: boolean;
}) {
  const tilt =
    index % 2 === 0 ? "motion-safe:-rotate-1" : "motion-safe:rotate-1";

  return (
    <Link
      href={`/blogs/${post.slug}`}
      className="group block rounded-[2.4rem] outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
    >
      <span
        className={cn(
          "relative block rounded-[2rem] bg-white p-2 shadow-xl shadow-[#132B3F]/10 ring-1 ring-[#132B3F]/10 transition-transform duration-300 ease-out group-hover:rotate-0",
          tilt,
        )}
      >
        <span
          className={cn(
            "flex flex-wrap items-center justify-between gap-x-3 gap-y-2 px-3 pt-2 pb-3",
            wide && "sm:px-4",
          )}
        >
          <time
            dateTime={post.date}
            className="text-[0.7rem] font-bold tracking-[0.14em] text-[#132B3F]/60 uppercase tabular-nums"
          >
            {formatBlogDate(post.date)}
          </time>
          <span className="flex flex-wrap items-center gap-1.5">
            {post.tags.slice(0, 2).map((tag, tagIndex) => (
              <span
                key={tag}
                className={cn(
                  "inline-flex items-center rounded-full px-2.5 py-1 text-[0.6rem] font-extrabold tracking-[0.12em] uppercase shadow-sm",
                  INK_STYLES[(tagIndex + index) % INK_STYLES.length],
                )}
              >
                {tag}
              </span>
            ))}
          </span>
        </span>

        <span
          className={cn(
            "relative block w-full overflow-hidden rounded-[1.6rem] bg-muted",
            wide
              ? "aspect-4/3 md:aspect-21/9 min-h-[420px] md:min-h-[280px]"
              : "aspect-4/3 md:aspect-16/10 min-h-[420px] md:min-h-[340px]",
          )}
        >
          {post.cover.src ? (
            /* biome-ignore lint/performance/noImgElement: covers can live on any host, so next/image's allow-list would reject them */
            <img
              src={post.cover.src}
              alt={post.cover.alt}
              className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05] motion-reduce:transition-none"
              loading="lazy"
            />
          ) : (
            <span
              aria-hidden="true"
              className="absolute inset-0 grid place-items-center bg-[#132B3F]/10 text-4xl font-black text-[#132B3F]/30"
            >
              {post.title.charAt(0).toUpperCase()}
            </span>
          )}
          <span
            className={cn(
              "blog-fold pointer-events-none absolute inset-x-0 bottom-0 flex flex-col bg-[#132B3F] px-5 pt-5 pb-6",
              wide ? "sm:px-6" : "",
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                "h-1 w-12 rounded-sm mb-1",
                INK_STYLES[index % INK_STYLES.length],
              )}
            />
            <span
              className="line-clamp-1 text-2xl font-black tracking-tight text-[#FFF4DE] sm:text-3xl lg:text-4xl"
              style={{
                transitionDelay: "0.12s",
                transitionProperty: "opacity, transform",
                transitionDuration: "0.5s",
                transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              {post.title}
            </span>
            <span
              className="mt-2 line-clamp-2 block text-sm leading-relaxed text-[#FFF4DE]/80 lg:text-base"
              style={{
                transitionDelay: "0.2s",
                transitionProperty: "opacity, transform",
                transitionDuration: "0.5s",
                transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              {post.description}
            </span>
            <span
              className="mt-3 inline-flex items-center gap-1.5 text-[0.65rem] font-extrabold tracking-[0.16em] text-[#FFD84D] uppercase"
              style={{
                transitionDelay: "0.28s",
                transitionProperty: "opacity, transform",
                transitionDuration: "0.5s",
                transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              <RollingText className="inline-block">Read article</RollingText>
              <ArrowUpRight aria-hidden="true" className="size-3.5" />
            </span>
          </span>
        </span>
      </span>
    </Link>
  );
}
