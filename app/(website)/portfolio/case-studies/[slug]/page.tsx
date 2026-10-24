import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import {
  getNextProject,
  getProject,
  getProjects,
  getServiceBySlug,
} from "@/lib/constant/portfolio";

type Params = Promise<{ slug: string }>;

/** One template renders every project in PROJECTS. */
export async function generateStaticParams() {
  return getProjects().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) {
    return { title: "Case study not found - S-Sense Media" };
  }
  return {
    title: `${project.client}: ${project.title} - S-Sense Media`,
    description: project.excerpt,
    openGraph: {
      title: project.title,
      description: project.excerpt,
      type: "article",
      images: [{ url: project.cover.src, alt: project.cover.alt }],
    },
  };
}

export default async function CaseStudy({ params }: { params: Params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const service = getServiceBySlug(project.service);
  const next = getNextProject(project.slug);
  const serviceHref = service
    ? `/portfolio/our-work?service=${encodeURIComponent(service.slug)}`
    : "/portfolio/our-work";

  return (
    <article className="pb-14 md:px-10 md:pb-20">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/portfolio/our-work"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          All projects
        </Link>

        <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2">
          <span className="text-sm font-medium">{project.client}</span>
          <span aria-hidden="true" className="h-3 w-px bg-border" />
          <span className="text-xs tabular-nums text-muted-foreground">
            {project.year}
          </span>
          <Link
            href={serviceHref}
            className="rounded-full border border-border px-2.5 py-0.5 text-xs font-medium transition-colors hover:border-foreground hover:text-foreground"
          >
            {service?.name}
          </Link>
        </div>

        <Reveal y={20}>
          <h1 className="mt-4 text-[clamp(1.9rem,4.5vw,3rem)] leading-[1.08] font-semibold tracking-tight text-balance">
            {project.title}
          </h1>
          <p className="mt-4 max-w-[58ch] text-lg leading-relaxed text-muted-foreground">
            {project.excerpt}
          </p>
        </Reveal>
      </div>

      <Reveal delay={0.08}>
        <div className="relative mx-auto mt-10 aspect-video max-w-5xl overflow-hidden rounded-4xl bg-muted">
          <Image
            src={project.cover.src}
            alt={project.cover.alt}
            fill
            priority
            sizes="(min-width: 1024px) 80vw, 100vw"
            className="object-cover"
          />
        </div>
      </Reveal>

      {project.stats.length > 0 ? (
        <Reveal delay={0.08}>
          <dl className="mx-auto mt-8 grid max-w-5xl grid-cols-1 gap-px overflow-hidden rounded-4xl border border-border bg-border sm:grid-cols-2">
            {project.stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-center gap-1 bg-background px-4 py-6 text-center"
              >
                <dt className="text-3xl font-semibold tabular-nums tracking-tight">
                  {stat.value}
                </dt>
                <dd className="text-sm text-muted-foreground">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      ) : null}

      <div className="mx-auto mt-12 max-w-[65ch]">
        {project.body.map((block) => {
          const key =
            block.type === "list" ? block.items.join(" ") : block.text;
          if (block.type === "heading") {
            return (
              <h2
                key={key}
                className="mt-10 text-[clamp(1.2rem,2vw,1.5rem)] leading-tight font-semibold tracking-tight first:mt-0"
              >
                {block.text}
              </h2>
            );
          }
          if (block.type === "list") {
            return (
              <ul
                key={key}
                className="mt-5 list-disc space-y-2 pl-5 leading-relaxed text-foreground/80"
              >
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            );
          }
          return (
            <p
              key={key}
              className="mt-5 leading-relaxed text-foreground/80 first:mt-0"
            >
              {block.text}
            </p>
          );
        })}

        <div className="mt-12 border-t border-border pt-8">
          <Link
            href={serviceHref}
            className="inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-muted-foreground"
          >
            More {service?.name} work
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </div>

      <section className="mx-auto mt-16 max-w-5xl border-t border-border pt-10">
        <Reveal y={20}>
          <h2 className="text-lg font-semibold tracking-tight">Next project</h2>
        </Reveal>
        <Reveal delay={0.08}>
          <ul className="mt-4">
            <li>
              <Link
                href={`/portfolio/case-studies/${next.slug}`}
                className="group flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:gap-6"
              >
                <span className="flex shrink-0 items-center gap-2 text-xs tabular-nums text-muted-foreground sm:w-28">
                  <span>{next.client}</span>
                  <span aria-hidden="true" className="h-3 w-px bg-border" />
                  <span>{next.year}</span>
                </span>
                <span className="text-base leading-snug font-medium tracking-tight group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">
                  {next.title}
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="hidden size-4 shrink-0 self-center text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:block motion-reduce:transition-none"
                />
              </Link>
            </li>
          </ul>
        </Reveal>
      </section>
    </article>
  );
}
