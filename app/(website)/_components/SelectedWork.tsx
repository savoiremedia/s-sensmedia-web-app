import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import ParallaxImage from "@/components/ParallaxImage";
import Reveal from "@/components/Reveal";
import RollingText from "@/components/RollingText";
import SplitScroll from "@/components/SplitScroll";
import { getProject, type Project } from "@/lib/constant/portfolio";
import CountUp from "./CountUp";
import { DoodleLayer, Halftone, Sparkle } from "./Doodles";

const FEATURED_SLUGS = [
  "aurelia-jewels-search",
  "verde-skincare-funnel",
  "metrocabs-booking-site",
];

export default function SelectedWork() {
  const [lead, ...supporting] = FEATURED_SLUGS.map(getProject).filter(
    (project): project is Project => Boolean(project),
  );

  if (!lead) return null;

  return (
    <section className="relative border-t py-16 md:px-10 md:py-20">
      <DoodleLayer>
        <Halftone className="absolute top-6 right-0 hidden size-16 text-foreground/15 lg:block" />
        <Sparkle className="doodle-drift absolute top-1/2 left-[46%] hidden size-5 text-primary/45 xl:block" />
        <Sparkle
          className="doodle-drift absolute bottom-24 right-8 hidden size-4 text-primary/40 md:block"
          style={{ animationDelay: "1.8s" }}
        />
      </DoodleLayer>
      <Reveal y={20}>
        <div className="relative flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-[clamp(1.75rem,3.5vw,2.75rem)] leading-tight font-semibold tracking-tight text-balance">
            Selected work.
          </h2>
          <Link
            href="/portfolio/case-studies"
            className="group inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-primary"
          >
            <RollingText>All case studies</RollingText>
            <ArrowUpRight aria-hidden="true" className="size-4 " />
          </Link>
        </div>
      </Reveal>

      <SplitScroll
        className="mt-14"
        eyebrow={lead.client}
        title={lead.title}
        description={lead.excerpt}
        href={`/portfolio/case-studies/${lead.slug}`}
        watermark="WORK"
        image={{ src: lead.cover.src, alt: lead.cover.alt }}
        stats={lead.stats}
      />

      <Reveal>
        <div className="mt-12 grid gap-10 md:mt-14 md:grid-cols-2 md:gap-12">
          {supporting.map((project) => (
            <article key={project.slug}>
              <Link
                href={`/portfolio/case-studies/${project.slug}`}
                className="group relative block aspect-16/10 overflow-hidden rounded-2xl bg-muted outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <ParallaxImage
                  src={project.cover.src}
                  alt={project.cover.alt}
                  className="absolute inset-0"
                  sizes="(min-width: 768px) 45vw, calc(100vw - 40px)"
                  amount={12}
                  imageClassName="grayscale transition duration-500 ease-out group-hover:grayscale-0 motion-reduce:transition-none"
                />
              </Link>
              <p className="mt-5 text-xs font-medium text-primary">
                {project.client}
              </p>
              <h3 className="mt-1.5 text-xl leading-snug font-semibold tracking-tight text-balance">
                <Link
                  href={`/portfolio/case-studies/${project.slug}`}
                  className="underline-offset-4 hover:underline"
                >
                  {project.title}
                </Link>
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
                {project.excerpt}
              </p>
              <dl className="mt-4 flex gap-10 border-t border-border pt-4">
                {project.stats.map((stat, index) => (
                  <div key={stat.label}>
                    <dd className="text-lg font-semibold tabular-nums tracking-tight">
                      <CountUp value={stat.value} delay={index * 0.12} />
                    </dd>
                    <dt className="mt-0.5 text-xs text-muted-foreground">
                      {stat.label}
                    </dt>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
