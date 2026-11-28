import { and, count, desc, eq, ilike, sql } from "drizzle-orm";
import { ChevronLeft, ChevronRight, PenLine } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { db } from "@/lib/db";
import { blogs, categories, media } from "@/lib/db/schema";
import StatusBadge from "../../_components/StatusBadge";
import BlogFilters from "./_components/BlogFilters";
import DeletePostForm from "./_components/DeletePostForm";

export const metadata: Metadata = {
  title: "Blog management — S-Sense Media",
  robots: { index: false, follow: false },
};

const STATUS_VALUES = ["draft", "scheduled", "published", "archived"] as const;
type StatusValue = (typeof STATUS_VALUES)[number];
type Status = "all" | StatusValue;

const PAGE_SIZE = 10;

/**
 * Reads searchParams and DB on every request — can't be part of the static
 * shell, so this segment blocks on the server.
 */
export const instant = false;

const dateFormat = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

function parseStatus(raw: string | string[] | undefined): Status {
  const value = Array.isArray(raw) ? raw[0] : raw;
  return (STATUS_VALUES as readonly string[]).includes(value ?? "")
    ? (value as StatusValue)
    : "all";
}

function pageHref(page: number, q: string, status: Status) {
  const params = new URLSearchParams();
  if (q) params.set("q", q);
  if (status !== "all") params.set("status", status);
  if (page > 1) params.set("page", String(page));
  const qs = params.toString();
  return qs ? `/admin/blog-management?${qs}` : "/admin/blog-management";
}

export default async function BlogManagementPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const raw = await searchParams;
  const q = (typeof raw.q === "string" ? raw.q : "").trim();
  const status = parseStatus(raw.status);
  const page = Math.max(
    1,
    Number.parseInt(typeof raw.page === "string" ? raw.page : "1", 10) || 1,
  );

  const qConditions = q ? [ilike(blogs.title, `%${q}%`)] : [];
  const qWhere = qConditions.length > 0 ? and(...qConditions) : undefined;

  const statusCounts = qWhere
    ? await db
        .select({ status: blogs.status, n: count() })
        .from(blogs)
        .where(qWhere)
        .groupBy(blogs.status)
    : await db
        .select({ status: blogs.status, n: count() })
        .from(blogs)
        .groupBy(blogs.status);

  const counts = {
    all: 0,
    draft: 0,
    scheduled: 0,
    published: 0,
    archived: 0,
  } as Record<Status, number>;
  for (const row of statusCounts) {
    counts.all += row.n;
    counts[row.status] = row.n;
  }

  const conditions = [...qConditions];
  if (status !== "all") {
    conditions.push(eq(blogs.status, status));
  }
  const where = conditions.length > 0 ? and(...conditions) : undefined;

  const [totalRow] = await db.select({ n: count() }).from(blogs).where(where);
  const total = totalRow?.n ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  const rows = await db
    .select({
      id: blogs.id,
      slug: blogs.slug,
      title: blogs.title,
      status: blogs.status,
      publishedAt: blogs.publishedAt,
      createdAt: blogs.createdAt,
      readTimeMin: blogs.readTimeMin,
      categoryName: categories.name,
      coverUrl: media.url,
      coverAlt: media.alt,
    })
    .from(blogs)
    .leftJoin(categories, eq(blogs.categoryId, categories.id))
    .leftJoin(media, eq(blogs.coverMediaId, media.id))
    .where(where)
    .orderBy(desc(sql`coalesce(${blogs.publishedAt}, ${blogs.createdAt})`))
    .limit(PAGE_SIZE)
    .offset((page - 1) * PAGE_SIZE);

  const hasFilters = q !== "" || status !== "all";

  return (
    <div className="grid gap-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold tracking-[0.2em] text-[#FF8A5C] uppercase">
            Content
          </p>
          <h1 className="mt-2 text-[clamp(1.9rem,4vw,2.75rem)] leading-none font-black tracking-tight text-[#132B3F]">
            Blog management
          </h1>
          <p className="mt-2 text-sm text-[#132B3F]/55">
            {total === 0
              ? "No posts yet"
              : `${total} ${total === 1 ? "post" : "posts"}`}
            {q ? ` matching “${q}”` : ""}
          </p>
        </div>
        <Link
          href="/admin/blog-management/new"
          className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#132B3F] px-5 text-sm font-bold tracking-[0.1em] text-[#FFF4DE] uppercase transition-colors hover:bg-[#FF8A5C] outline-none focus-visible:ring-2 focus-visible:ring-[#132B3F]/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F4EC]"
        >
          <PenLine aria-hidden="true" className="size-4" />
          New post
        </Link>
      </div>

      <BlogFilters q={q} status={status} counts={counts} />

      {rows.length === 0 ? (
        <div className="grid justify-items-start gap-3 rounded-3xl border border-dashed border-[#132B3F]/20 bg-white p-7">
          <p className="font-black text-[#132B3F]">
            {hasFilters ? "No posts match your filters" : "No posts yet"}
          </p>
          <p className="max-w-[52ch] text-sm leading-relaxed text-[#132B3F]/60">
            {hasFilters
              ? "Try a different search term or clear the filters to see everything."
              : "Create your first post — it will appear here with its status, category and publish date."}
          </p>
          {hasFilters ? (
            <Link
              href="/admin/blog-management"
              className="mt-1 inline-flex h-10 items-center rounded-xl border border-[#132B3F]/15 bg-white px-4 text-sm font-bold text-[#132B3F] transition-colors hover:bg-[#132B3F]/5"
            >
              Clear filters
            </Link>
          ) : (
            <Link
              href="/admin/blog-management/new"
              className="mt-1 inline-flex h-10 items-center rounded-xl bg-[#132B3F] px-4 text-sm font-bold text-[#FFF4DE] transition-colors hover:bg-[#FF8A5C]"
            >
              Write your first post
            </Link>
          )}
        </div>
      ) : (
        <div className="overflow-hidden rounded-3xl border border-[#132B3F]/8 bg-white">
          <ul className="divide-y divide-[#132B3F]/8">
            {rows.map((post) => (
              <li
                key={post.id}
                className="flex flex-wrap items-center gap-x-4 gap-y-3 p-4 sm:flex-nowrap sm:p-5"
              >
                <div className="relative size-14 shrink-0 overflow-hidden rounded-xl bg-[#132B3F]/6">
                  {post.coverUrl ? (
                    /* biome-ignore lint/performance/noImgElement: covers can live on any host, so next/image's allow-list would reject them */
                    <img
                      src={post.coverUrl}
                      alt={post.coverAlt ?? ""}
                      className="absolute inset-0 size-full object-cover"
                      loading="lazy"
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 flex items-center justify-center text-sm font-black text-[#132B3F]/40"
                    >
                      {post.title.charAt(0).toUpperCase()}
                    </span>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <Link
                    href={`/admin/blog-management/${post.id}`}
                    className="block"
                  >
                    <p className="truncate text-[0.95rem] font-bold text-[#132B3F]">
                      {post.title}
                    </p>
                    <p className="mt-0.5 truncate text-xs text-[#132B3F]/50">
                      /blogs/{post.slug}
                      {post.categoryName ? ` · ${post.categoryName}` : ""}
                      {` · ${post.readTimeMin} min read`}
                    </p>
                  </Link>
                </div>

                <StatusBadge status={post.status} />

                <DeletePostForm post={{ id: post.id, title: post.title }} />

                <span className="w-24 text-right text-xs font-medium tabular-nums text-[#132B3F]/50">
                  {dateFormat.format(post.publishedAt ?? post.createdAt)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {totalPages > 1 && (
        <nav
          aria-label="Pagination"
          className="flex items-center justify-between gap-4"
        >
          {page > 1 ? (
            <Link
              href={pageHref(page - 1, q, status)}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-[#132B3F]/15 bg-white px-4 text-sm font-bold text-[#132B3F] transition-colors hover:bg-[#132B3F]/5"
            >
              <ChevronLeft aria-hidden="true" className="size-4" />
              Previous
            </Link>
          ) : (
            <span
              aria-disabled="true"
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-[#132B3F]/10 bg-white/60 px-4 text-sm font-bold text-[#132B3F]/35"
            >
              <ChevronLeft aria-hidden="true" className="size-4" />
              Previous
            </span>
          )}
          <span className="text-sm font-medium text-[#132B3F]/55 tabular-nums">
            Page {page} of {totalPages}
          </span>
          {page < totalPages ? (
            <Link
              href={pageHref(page + 1, q, status)}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-[#132B3F]/15 bg-white px-4 text-sm font-bold text-[#132B3F] transition-colors hover:bg-[#132B3F]/5"
            >
              Next
              <ChevronRight aria-hidden="true" className="size-4" />
            </Link>
          ) : (
            <span
              aria-disabled="true"
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-[#132B3F]/10 bg-white/60 px-4 text-sm font-bold text-[#132B3F]/35"
            >
              Next
              <ChevronRight aria-hidden="true" className="size-4" />
            </span>
          )}
        </nav>
      )}
    </div>
  );
}
