import Image from "next/image";
import Link from "next/link";
import { type BlogPost, formatBlogDate } from "@/lib/constant/blogs";

export default function LatestPosts({ posts }: { posts: BlogPost[] }) {
  return (
    <section>
      <h2 className="text-sm font-semibold tracking-tight">Latest articles</h2>
      <ul className="mt-4 space-y-4">
        {posts.map((post) => (
          <li key={post.slug}>
            <Link
              href={`/blogs/${post.slug}`}
              className="group grid grid-cols-[4.5rem_1fr] items-start gap-4"
            >
              <span className="relative block aspect-4/3 overflow-hidden rounded-xl bg-muted">
                <Image
                  src={post.cover.src}
                  alt={post.cover.alt}
                  fill
                  sizes="72px"
                  className="object-cover"
                />
              </span>
              <span className="block min-w-0">
                <time
                  dateTime={post.date}
                  className="block text-[0.7rem] tabular-nums text-muted-foreground"
                >
                  {formatBlogDate(post.date)}
                </time>
                <span className="mt-1 block text-sm leading-snug font-medium group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">
                  {post.title}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
