import Link from "next/link";
import {
  firstSearchParam,
  getBlogCategories,
  getBlogTags,
} from "@/lib/constant/blogs";
import { cn } from "@/lib/utils";

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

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
        <h2 className="text-sm font-semibold tracking-tight">Categories</h2>
        <ul className="mt-3">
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
                  <span
                    className={cn(
                      "min-w-0 truncate transition-colors",
                      isActive
                        ? "font-medium text-foreground"
                        : "text-muted-foreground group-hover:text-foreground",
                    )}
                  >
                    {item.name}
                  </span>
                  <span
                    aria-hidden="true"
                    className="min-w-4 flex-1 self-center border-b border-dashed border-border"
                  />
                  <span
                    className={cn(
                      "shrink-0 rounded-full text-xs tabular-nums",
                      isActive
                        ? "bg-foreground px-2 py-0.5 font-medium text-background"
                        : "text-muted-foreground",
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

      <section className="mt-8 border-t border-border pt-6">
        <h2 className="text-sm font-semibold tracking-tight">Tags</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {tags.map((item) => {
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
                  "rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                  isActive
                    ? "border-foreground bg-foreground text-background"
                    : "border-border text-muted-foreground hover:border-foreground hover:text-foreground",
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
