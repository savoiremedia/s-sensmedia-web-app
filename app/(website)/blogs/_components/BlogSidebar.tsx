import Link from "next/link";
import { Sparkle } from "../../_components/Doodles";
import {
  firstSearchParam,
  getBlogCategories,
  getBlogTags,
} from "@/lib/constant/blogs";
import { cn } from "@/lib/utils";

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

/** Sits on the navy sidebar card — cream type, ink count chips. */
export default async function BlogSidebar({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const query = await searchParams;
  const activeCategory = firstSearchParam(query.category);
  const activeTag = firstSearchParam(query.tag);
  const categories = getBlogCategories();
  const tags = getBlogTags();

  return (
    <div>
      <section>
        <h2 className="text-[0.65rem] font-extrabold tracking-[0.2em] text-[#FFF4DE]/60 uppercase">
          Browse by category
        </h2>
        <ul className="mt-4">
          {categories.map((item) => {
            const isActive = item.slug === activeCategory;
            return (
              <li key={item.slug}>
                <Link
                  href={
                    isActive
                      ? "/blogs"
                      : `/blogs?category=${encodeURIComponent(item.slug)}`
                  }
                  aria-current={isActive ? "page" : undefined}
                  className="group flex items-baseline gap-3 py-1.5 text-sm"
                >
                  {isActive && (
                    <Sparkle
                      aria-hidden="true"
                      className="size-3 shrink-0 self-center text-[#FFD84D]"
                    />
                  )}
                  <span
                    className={cn(
                      "min-w-0 truncate transition-colors",
                      isActive
                        ? "font-bold text-[#FFF4DE]"
                        : "text-[#FFF4DE]/65 group-hover:text-[#FFF4DE]",
                    )}
                  >
                    {item.name}
                  </span>
                  <span
                    aria-hidden="true"
                    className="min-w-4 flex-1 self-center border-b-2 border-dashed border-[#FFF4DE]/25"
                  />
                  <span
                    className={cn(
                      "shrink-0 rounded-full text-xs font-bold tabular-nums",
                      isActive
                        ? "bg-primary px-2.5 py-0.5 text-primary-foreground shadow-sm"
                        : "px-1 text-[#FFF4DE]/50",
                    )}
                  >
                    {item.count}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="mt-8 border-t-2 border-dashed border-[#FFF4DE]/25 pt-6">
        <h2 className="text-[0.65rem] font-extrabold tracking-[0.2em] text-[#FFF4DE]/60 uppercase">
          Tags
        </h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {tags.map((item, index) => {
            const isActive = item.slug === activeTag;
            return (
              <Link
                key={item.slug}
                href={
                  isActive
                    ? "/blogs"
                    : `/blogs?tag=${encodeURIComponent(item.slug)}`
                }
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "inline-flex items-center rounded-full px-3.5 py-1.5 text-xs font-bold transition-all hover:-translate-y-0.5",
                  index % 2 === 0
                    ? "motion-safe:-rotate-1"
                    : "motion-safe:rotate-1",
                  isActive
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "ring-1 ring-[#FFF4DE]/30 text-[#FFF4DE]/80 hover:bg-[#FFD84D] hover:text-[#132B3F] hover:ring-[#FFD84D]",
                )}
              >
                {item.name}
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
