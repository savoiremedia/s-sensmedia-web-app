import Image from "next/image";
import Link from "next/link";

export type GalleryProject = {
  slug: string;
  title: string;
  client: string;
  cover: { src: string; alt: string };
  stats: { value: string; label: string }[];
};

export default function WorkTile({
  project,
  clone = false,
  eager = false,
}: {
  project: GalleryProject;
  clone?: boolean;
  eager?: boolean;
}) {
  return (
    <Link
      href={`/portfolio/case-studies/${project.slug}`}
      aria-hidden={clone || undefined}
      tabIndex={clone ? -1 : undefined}
      draggable={false}
      className="group relative block h-full w-full overflow-hidden rounded-3xl bg-muted outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <Image
        src={project.cover.src}
        alt=""
        fill
        draggable={false}
        loading={eager ? "eager" : "lazy"}
        sizes="(min-width: 1024px) 20vw, (min-width: 768px) 30vw, 50vw"
        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
      />

      <span className="absolute inset-x-2.5 bottom-2.5 block rounded-2xl bg-background p-3 transition duration-300 ease-out sm:inset-x-3 sm:bottom-3 sm:p-4 lg:translate-y-2 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:group-focus-within:translate-y-0 lg:group-focus-within:opacity-100 motion-reduce:transition-none">
        <span className="block text-[0.65rem] font-semibold text-primary uppercase">
          {project.client}
        </span>
        <span className="mt-1 block text-sm leading-snug font-medium tracking-tight text-foreground text-balance">
          {project.title}
        </span>
        <span className="mt-3 hidden flex-wrap gap-x-6 gap-y-1 sm:flex">
          {project.stats.map((stat) => (
            <span key={stat.label} className="block">
              <span className="block text-base font-semibold tabular-nums tracking-tight text-foreground">
                {stat.value}
              </span>
              <span className="mt-0.5 block text-[0.7rem] text-muted-foreground">
                {stat.label}
              </span>
            </span>
          ))}
        </span>
      </span>
    </Link>
  );
}
