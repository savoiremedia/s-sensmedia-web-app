"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import RollingText from "@/components/RollingText";
import { ScrollStagger, ScrollStaggerItem } from "@/components/ScrollReveal";
import type { Project } from "@/lib/constant/portfolio";

type NextCaseStudyProps = {
  project: Project;
};

export default function NextCaseStudy({ project }: NextCaseStudyProps) {
  return (
    <section aria-label="Next case study" className="mx-auto mt-16 md:mt-24">
      <ScrollStagger>
        <ScrollStaggerItem>
          <div className="flex flex-wrap items-center gap-4">
            <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] leading-[0.95] font-black tracking-tight text-[#132B3F]">
              Next case file
            </h2>
            <span
              aria-hidden="true"
              className="hidden min-w-6 flex-1 border-b-2 border-dashed border-[#132B3F]/15 sm:block"
            />
          </div>
        </ScrollStaggerItem>

        <ScrollStaggerItem>
          <Link
            href={`/portfolio/${project.slug}`}
            className="group mt-8 block rounded-[2.4rem] outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
          >
            <article className="grid overflow-hidden rounded-[2rem] bg-white ring-1 ring-[#132B3F]/10 shadow-sm transition-shadow duration-300 group-hover:shadow-xl group-hover:shadow-[#132B3F]/10 md:grid-cols-2">
              <div className="relative aspect-16/10 overflow-hidden bg-muted md:aspect-auto md:h-full md:min-h-[280px]">
                <Image
                  src={project.cover.src}
                  alt={project.cover.alt}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05] motion-reduce:transition-none"
                />
              </div>

              <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 md:p-10">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="text-[0.65rem] font-extrabold tracking-[0.18em] text-[#FF8A5C] uppercase">
                      {project.client}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-3 w-px bg-[#132B3F]/15"
                    />
                    <span className="text-[0.65rem] font-bold tracking-[0.18em] text-[#132B3F]/55 uppercase tabular-nums">
                      {project.year}
                    </span>
                  </div>

                  <h3 className="mt-3 text-2xl leading-[1.12] font-black tracking-tight text-[#132B3F] text-balance sm:text-3xl">
                    {project.title}
                  </h3>

                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#132B3F]/70">
                    {project.description}
                  </p>
                </div>

                <span className="inline-flex items-center gap-1.5 text-[0.65rem] font-extrabold tracking-[0.16em] text-[#132B3F] uppercase">
                  <RollingText>Open case study</RollingText>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </div>
            </article>
          </Link>
        </ScrollStaggerItem>
      </ScrollStagger>
    </section>
  );
}
