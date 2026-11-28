import { count, desc, eq, sql } from "drizzle-orm";
import { FileText, PenLine } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { db } from "@/lib/db";
import { blogs, categories } from "@/lib/db/schema";
import StatusBadge from "../../_components/StatusBadge";

export const metadata: Metadata = {
  title: "Dashboard — S-Sense Media",
  robots: { index: false, follow: false },
};

const dateFormat = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

type Stat = {
  label: string;
  value: number;
  dot: string;
};

/**
 * Live counts — never prerendered. `connection()` runs outside <Suspense>,
 * so this segment blocks on the server (admin area, blocking is correct).
 */
export const instant = false;

export default async function DashboardPage() {
  // Live counts — never prerendered.
  await connection();

  const statusRows = await db
    .select({ status: blogs.status, n: count() })
    .from(blogs)
    .groupBy(blogs.status);

  const byStatus = new Map(statusRows.map((row) => [row.status, row.n]));
  const total = statusRows.reduce((sum, row) => sum + row.n, 0);

  const stats: Stat[] = [
    { label: "Total posts", value: total, dot: "bg-[#132B3F]" },
    {
      label: "Published",
      value: byStatus.get("published") ?? 0,
      dot: "bg-[#132B3F]/40",
    },
    {
      label: "Drafts",
      value: byStatus.get("draft") ?? 0,
      dot: "bg-[#FF8A5C]",
    },
    {
      label: "Scheduled",
      value: byStatus.get("scheduled") ?? 0,
      dot: "bg-[#FFD84D]",
    },
  ];

  const recent = await db
    .select({
      id: blogs.id,
      title: blogs.title,
      status: blogs.status,
      publishedAt: blogs.publishedAt,
      createdAt: blogs.createdAt,
      readTimeMin: blogs.readTimeMin,
      categoryName: categories.name,
    })
    .from(blogs)
    .leftJoin(categories, eq(blogs.categoryId, categories.id))
    .orderBy(desc(sql`coalesce(${blogs.publishedAt}, ${blogs.createdAt})`))
    .limit(5);

  return (
    <div className="grid gap-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold tracking-[0.2em] text-[#FF8A5C] uppercase">
            Admin
          </p>
          <h1 className="mt-2 text-[clamp(1.9rem,4vw,2.75rem)] leading-none font-black tracking-tight text-[#132B3F]">
            Dashboard
          </h1>
        </div>
        <Link
          href="/admin/blog-management/new"
          className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#132B3F] px-5 text-sm font-bold tracking-[0.1em] text-[#FFF4DE] uppercase transition-colors hover:bg-[#FF8A5C] outline-none focus-visible:ring-2 focus-visible:ring-[#132B3F]/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F4EC]"
        >
          <PenLine aria-hidden="true" className="size-4" />
          New post
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-3xl border border-[#132B3F]/8 bg-white p-5 sm:p-6"
          >
            <div className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className={`size-2.5 rounded-full ${stat.dot}`}
              />
              <p className="text-[0.65rem] font-bold tracking-[0.16em] text-[#132B3F]/55 uppercase">
                {stat.label}
              </p>
            </div>
            <p className="mt-3 text-4xl leading-none font-black tabular-nums text-[#132B3F]">
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      <section className="rounded-3xl border border-[#132B3F]/8 bg-white p-5 sm:p-7">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-lg font-black tracking-tight text-[#132B3F]">
            Recent posts
          </h2>
          <Link
            href="/admin/blog-management"
            className="text-sm font-bold text-[#FF8A5C] underline-offset-4 hover:underline"
          >
            View all
          </Link>
        </div>

        {recent.length === 0 ? (
          <div className="mt-6 grid justify-items-start gap-3 rounded-2xl border border-dashed border-[#132B3F]/20 bg-[#F7F4EC] p-6">
            <FileText
              aria-hidden="true"
              className="size-6 text-[#132B3F]/40"
              strokeWidth={1.75}
            />
            <p className="font-bold text-[#132B3F]">No posts yet</p>
            <p className="max-w-[46ch] text-sm leading-relaxed text-[#132B3F]/60">
              Write your first post and it will show up here with its status and
              publish date.
            </p>
            <Link
              href="/admin/blog-management/new"
              className="mt-1 inline-flex h-10 items-center rounded-xl bg-[#132B3F] px-4 text-sm font-bold text-[#FFF4DE] transition-colors hover:bg-[#FF8A5C]"
            >
              Write your first post
            </Link>
          </div>
        ) : (
          <ul className="mt-4 divide-y divide-[#132B3F]/8">
            {recent.map((post) => (
              <li
                key={post.id}
                className="flex flex-wrap items-center gap-x-4 gap-y-2 py-3.5"
              >
                <span className="min-w-0 flex-1 truncate text-[0.95rem] font-semibold text-[#132B3F]">
                  {post.title}
                </span>
                {post.categoryName && (
                  <span className="hidden rounded-full bg-[#132B3F]/6 px-2.5 py-0.5 text-[0.68rem] font-bold tracking-wider text-[#132B3F]/60 uppercase sm:inline">
                    {post.categoryName}
                  </span>
                )}
                <StatusBadge status={post.status} />
                <span className="w-24 text-right text-xs font-medium tabular-nums text-[#132B3F]/50">
                  {dateFormat.format(post.publishedAt ?? post.createdAt)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
