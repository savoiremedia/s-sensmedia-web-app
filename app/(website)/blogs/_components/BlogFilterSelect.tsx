"use client";

import { ChevronDown, Filter } from "lucide-react";
import { useRouter } from "next/navigation";
import type { PublicTaxonomy } from "@/lib/blogs/public";

/**
 * Category + tag dropdowns. Selecting an option updates the URL so filtering
 * stays shareable and crawlable (`/blogs?tag=google-ads`).
 */
export default function BlogFilterSelect({
  categories,
  tags,
  activeCategory,
  activeTag,
}: {
  categories: PublicTaxonomy[];
  tags: PublicTaxonomy[];
  activeCategory?: string;
  activeTag?: string;
}) {
  const router = useRouter();

  function navigate(next: { category?: string; tag?: string }) {
    const params = new URLSearchParams();
    const category = next.category ?? activeCategory;
    const tag = next.tag ?? activeTag;
    if (category) params.set("category", category);
    if (tag) params.set("tag", tag);
    const query = params.toString();
    router.push(query ? `/blogs?${query}` : "/blogs");
  }

  return (
    <div className="mb-8 flex flex-wrap items-center gap-3">
      <span className="inline-flex items-center gap-1.5 text-[0.65rem] font-extrabold tracking-[0.18em] text-[#132B3F]/60 uppercase">
        <Filter aria-hidden="true" className="size-3.5" />
        Filter
      </span>

      <label className="relative inline-flex items-center">
        <span className="sr-only">Filter by category</span>
        <select
          value={activeCategory ?? ""}
          onChange={(event) =>
            navigate({ category: event.target.value || undefined })
          }
          className="appearance-none rounded-full border border-[#132B3F]/12 bg-white py-2 pr-9 pl-4 text-xs font-bold text-[#132B3F] shadow-sm outline-none transition-colors hover:border-[#132B3F]/30 focus-visible:ring-2 focus-visible:ring-[#132B3F]/25"
        >
          <option value="">All categories</option>
          {categories.map((category) => (
            <option key={category.slug} value={category.slug}>
              {category.name} ({category.count})
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute right-3 size-3.5 text-[#132B3F]/50"
        />
      </label>

      <label className="relative inline-flex items-center">
        <span className="sr-only">Filter by tag</span>
        <select
          value={activeTag ?? ""}
          onChange={(event) =>
            navigate({ tag: event.target.value || undefined })
          }
          className="appearance-none rounded-full border border-[#132B3F]/12 bg-white py-2 pr-9 pl-4 text-xs font-bold text-[#132B3F] shadow-sm outline-none transition-colors hover:border-[#132B3F]/30 focus-visible:ring-2 focus-visible:ring-[#132B3F]/25"
        >
          <option value="">All tags</option>
          {tags.map((tag) => (
            <option key={tag.slug} value={tag.slug}>
              {tag.name} ({tag.count})
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute right-3 size-3.5 text-[#132B3F]/50"
        />
      </label>
    </div>
  );
}
