import Image from "next/image";
import Link from "next/link";
import { type BlogPost, formatBlogDate } from "@/lib/constant/blogs";
import { cn } from "@/lib/utils";
import { Sparkle } from "../../_components/Doodles";
import { INK_STYLES } from "./inks";

/** Sits on the navy sidebar card — cream type, white-framed thumbs. */
export default function LatestPosts({ posts }: { posts: BlogPost[] }) {
  return (
    <section>
      <h2 className="flex items-center gap-2 text-[0.65rem] font-extrabold tracking-[0.2em] text-[#FFF4DE]/60 uppercase">
        <Sparkle
          aria-hidden="true"
          className="size-3.5 text-[#FFD84D]"
        />
        Latest articles
      </h2>
      <ul className="mt-5 space-y-5">
        {posts.map((post, index) => {
          const tilt =
            index % 2 === 0 ? "motion-safe:-rotate-1" : "motion-safe:rotate-1";
          return (
            <li key={post.slug}>
              <Link
                href={`/blogs/${post.slug}`}
                className="group grid grid-cols-[4.5rem_1fr] items-start gap-4"
              >
                <span
                  className={cn(
                    "relative block aspect-4/3 rounded-xl bg-white p-1 shadow-md transition-transform duration-300 group-hover:rotate-0",
                    tilt,
                  )}
                >
                  <span className="relative block size-full overflow-hidden rounded-lg bg-muted">
                    <Image
                      src={post.cover.src}
                      alt={post.cover.alt}
                      fill
                      sizes="72px"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.08] motion-reduce:transition-none"
                    />
                  </span>
                </span>
                <span className="block min-w-0">
                  <time
                    dateTime={post.date}
                    className="block text-[0.7rem] font-bold tracking-[0.12em] text-[#FFF4DE]/55 uppercase tabular-nums"
                  >
                    {formatBlogDate(post.date)}
                  </time>
                  <span className="mt-1 block text-[15px] leading-snug font-bold tracking-tight text-[#FFF4DE] group-hover:underline group-hover:decoration-2 group-hover:decoration-[#FF8A5C] group-hover:underline-offset-4">
                    {post.title}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      <div className="mt-6 hidden lg:block">
        <span
          className={cn(
            "inline-flex -rotate-2 items-center rounded-full px-3.5 py-1.5 text-[0.6rem] font-extrabold tracking-[0.16em] uppercase shadow-md",
            INK_STYLES[1],
          )}
        >
          New notes weekly
        </span>
      </div>
    </section>
  );
}
