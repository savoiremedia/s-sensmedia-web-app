import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import {
  bentoImages,
  getNextProject,
  getProject,
  getProjects,
  getServiceBySlug,
} from "@/lib/constant/portfolio";
import CaseStudyBody from "../_components/CaseStudyBody";
import CaseStudyCover from "../_components/CaseStudyCover";
import CaseStudyHero from "../_components/CaseStudyHero";
import CaseStudyServiceBand from "../_components/CaseStudyServiceBand";
import CaseStudyStats from "../_components/CaseStudyStats";
import NextCaseStudy from "../_components/NextCaseStudy";

type Params = Promise<{ slug: string }>;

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
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      type: "article",
      images: [{ url: project.cover.src, alt: project.cover.alt }],
    },
  };
}

export default function CaseStudy({ params }: { params: Params }) {
  return (
    <Suspense fallback={<CaseStudyFallback />}>
      <CaseStudyContent params={params} />
    </Suspense>
  );
}

async function CaseStudyContent({ params }: { params: Params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const service = getServiceBySlug(project.service);
  const next = getNextProject(project.slug);
  const serviceHref = service
    ? `/portfolio?service=${encodeURIComponent(service.slug)}`
    : "/portfolio";
  const fileNumber =
    getProjects().findIndex((p) => p.slug === project.slug) + 1;

  return (
    <article className="pb-14 md:px-10 md:pb-20">
      <BackLink />

      <CaseStudyHero
        client={project.client}
        title={project.title}
        description={project.description}
        year={project.year}
        serviceName={service?.name}
        serviceHref={serviceHref}
        fileNumber={fileNumber}
      />

      <CaseStudyCover
        src={project.cover.src}
        alt={project.cover.alt}
        client={project.client}
        year={project.year}
        images={bentoImages(project)}
        hoverScroll={project.service === "social-media-marketing"}
      />

      <CaseStudyStats stats={project.stats} />

      <CaseStudyBody body={project.body} />

      <CaseStudyServiceBand
        serviceName={service?.name}
        serviceHref={serviceHref}
      />

      <NextCaseStudy project={next} />
    </article>
  );
}

function BackLink() {
  return (
    <Link
      href="/portfolio"
      className="group mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-muted/40 px-4 py-2 text-xs font-bold text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
    >
      <ArrowLeft
        aria-hidden="true"
        className="size-3.5 transition-transform duration-300 group-hover:-translate-x-0.5"
      />
      All case studies
    </Link>
  );
}

function CaseStudyFallback() {
  return (
    <article
      aria-busy="true"
      className="animate-pulse space-y-8 pb-14 md:px-10 md:pb-20 motion-reduce:animate-none"
    >
      <div className="h-64 rounded-3xl bg-muted" />
      <div className="mx-auto aspect-16/10 max-w-5xl rounded-[2rem] bg-muted" />
      <div className="mx-auto grid max-w-5xl gap-5 sm:grid-cols-2">
        <div className="h-36 rounded-[1.75rem] bg-muted" />
        <div className="h-36 rounded-[1.75rem] bg-muted" />
      </div>
      <div className="mx-auto max-w-[68ch] space-y-4">
        <div className="h-7 w-1/3 rounded-lg bg-muted" />
        <div className="h-5 w-full rounded-lg bg-muted" />
        <div className="h-5 w-11/12 rounded-lg bg-muted" />
      </div>
    </article>
  );
}
