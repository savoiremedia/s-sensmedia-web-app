import { getServiceBySlug, Project } from "@/lib/constant/portfolio";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import React from "react";
import CountUp from "../../_components/CountUp";

export default function WorkCaseStudiesList({
  projects,
}: {
  projects: Project[];
}) {
  return (
    <div>
      <ul className="mt-12 border-t border-border">
        {projects.map((project) => {
          const service = getServiceBySlug(project.service);
          const stat = project.stats[0];

          return (
            <li key={project.slug} className="border-b border-border">
              <Link
                href={`/portfolio/case-studies/${project.slug}`}
                className="group grid gap-3 py-7 md:grid-cols-[minmax(0,0.7fr)_minmax(0,1.6fr)_auto] md:items-baseline md:gap-10"
              >
                <span className="block">
                  <span className="block text-sm font-medium">
                    {project.client}
                  </span>
                  <span className="mt-0.5 flex items-center gap-2 text-xs text-muted-foreground">
                    <span className="tabular-nums">{project.year}</span>
                    <span aria-hidden="true" className="h-3 w-px bg-border" />
                    <span>{service?.name}</span>
                  </span>
                </span>

                <span className="block min-w-0">
                  <span className="block text-lg leading-snug font-medium tracking-tight group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4 md:text-xl">
                    {project.title}
                  </span>
                  <span className="mt-1.5 line-clamp-2 block max-w-lg text-sm leading-relaxed text-muted-foreground">
                    {project.excerpt}
                  </span>
                </span>

                <span className="flex items-baseline gap-3 md:justify-end">
                  {stat ? (
                    <span className="block text-right">
                      <span className="block text-lg font-semibold tabular-nums">
                       <CountUp value={stat.value} duration={3} />
                      </span>
                      <span className="block text-xs text-muted-foreground">
                        {stat.label}
                      </span>
                    </span>
                  ) : null}
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground motion-reduce:transition-none"
                  />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
