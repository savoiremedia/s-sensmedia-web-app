"use client";

import { ArrowUpRight, Globe } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Sparkle } from "@/app/(website)/_components/Doodles";
import RollingText from "@/components/RollingText";
import { TAB_INKS, type TabInkTheme } from "@/lib/constant/case-study";
import type { Project } from "@/lib/constant/portfolio";
import { getServiceBySlug } from "@/lib/constant/portfolio";
import { cn } from "@/lib/utils";

interface CaseCardProps {
  project: Project;
  index: number;
  wide?: boolean;
  styleIndex: number;
}

export default function CaseCard({
  project,
  index,
  wide = false,
  styleIndex,
}: CaseCardProps) {
  const service = getServiceBySlug(project.service);
  const theme = TAB_INKS[styleIndex % TAB_INKS.length] as TabInkTheme;
  const stat1 = project.stats[0];
  const stat2 = project.stats[1];

  const challengeBlock = project.body.find((b, idx) => {
    if (b.type !== "paragraph") return false;
    const prev = project.body[idx - 1];
    return (
      prev?.type === "heading" && prev.text.toLowerCase().includes("challenge")
    );
  });
  const challengeText =
    challengeBlock && "text" in challengeBlock ? challengeBlock.text : null;

  const tilt =
    index % 2 === 0 ? "motion-safe:-rotate-1" : "motion-safe:rotate-1";

  return (
    <div className="group relative rounded-[2.4rem]">
      <article
        className={cn(
          "relative block rounded-[2rem] bg-white ring-1 ring-[#132B3F]/10 shadow-sm transition-transform duration-300 ease-out group-hover:rotate-0 group-hover:shadow-xl group-hover:shadow-[#132B3F]/10",
          tilt,
        )}
      >
        <Link
          href={`/portfolio/${project.slug}`}
          className="absolute inset-0 z-0 rounded-[2rem] outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
          <span className="sr-only">Read the {project.title} case study</span>
        </Link>

        <div className="pointer-events-none relative z-10">
          <div
            className={cn(
              "relative w-full overflow-hidden rounded-t-[2rem] bg-muted",
              wide
                ? "aspect-4/3 md:aspect-21/9 md:min-h-[280px]"
                : "aspect-4/3 md:aspect-16/10 md:min-h-[340px]",
            )}
          >
            <Link
              href={project.website || ""}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl bg-[#FFD84D]  absolute top-0 right-0 z-20 md:hidden"
            >
              <Globe aria-hidden="true" className="size-5 shrink-0" />
            </Link>
            <Image
              src={project.cover.src}
              alt={project.cover.alt}
              fill
              priority={index < 2}
              sizes={wide ? "100vw" : "(min-width: 1024px) 50vw, 100vw"}
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05] motion-reduce:transition-none"
            />
          </div>

          <div
            className="flex flex-col px-5 pt-5 pb-5 transition-all duration-500 ease-out sm:px-6 fine-pointer:absolute fine-pointer:inset-x-0 fine-pointer:bottom-0 fine-pointer:px-5 fine-pointer:pt-5 fine-pointer:pb-0 fine-pointer:bg-white/95 fine-pointer:backdrop-blur-sm fine-pointer:opacity-0 group-hover:opacity-100 motion-reduce:transition-none"
            style={{ transitionDelay: "0.08s" }}
          >
            <div className="flex md:hidden flex-wrap gap-4 justify-between items-center">
              <span className="inline-flex -rotate-2 items-center gap-2 rounded-full bg-[#FF8A5C] px-3.5 py-1.5 text-[0.65rem] font-extrabold tracking-[0.16em] text-white uppercase shadow-md">
                <Sparkle aria-hidden="true" className="size-3" />
                {project.client}
              </span>

              <span className="inline-flex rotate-1 items-center rounded-full border-2 border-dashed border-[#FFF4DE]/60 bg-[#132B3F]/80 px-3.5 py-1.5 text-[0.65rem] font-extrabold tracking-[0.16em] text-[#FFF4DE] uppercase backdrop-blur-xs">
                {service?.name}
              </span>
            </div>
            <div
              className="flex flex-col gap-3.5 opacity-100 translate-y-0 transition-all duration-500 ease-out fine-pointer:opacity-0 fine-pointer:translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 motion-reduce:transition-none"
              style={{ transitionDelay: "0.08s" }}
            >
              <h3 className="line-clamp-2 text-2xl font-black tracking-tight text-[#132B3F] sm:text-3xl lg:line-clamp-1 lg:text-4xl">
                {project.title}
              </h3>

              <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-[#132B3F]/70 lg:text-base">
                {project.excerpt}
              </p>

              {challengeText && (
                <p className="mb-3 line-clamp-1 text-xs leading-relaxed text-[#132B3F]/60">
                  Challenge: {challengeText}
                </p>
              )}

              <div
                className="mt-3 md:hidden inline-flex items-center gap-1.5 text-[0.65rem] font-extrabold tracking-[0.16em] uppercase"
                style={{ transitionDelay: "0.28s" }}
              >
                <RollingText
                  className={cn("inline-block text-primary", theme.ctaText)}
                >
                  Read full case study
                </RollingText>
                <ArrowUpRight
                  aria-hidden="true"
                  className={cn(
                    "size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
                    theme.ctaText,
                  )}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="pointer-events-none relative z-10 px-5 pt-4 pb-5 lg:p-6 lg:pt-0">
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 md:mt-5">
            {stat1 && (
              <StatInline
                value={stat1.value}
                label={stat1.label}
                color={theme.statColor}
              />
            )}
            {stat2 && (
              <StatInline
                value={stat2.value}
                label={stat2.label}
                color={theme.statColor2}
              />
            )}
          </div>

          {service?.href && (
            <div className="mt-4 md:hidden pt-3 border-t border-[#132B3F]/10">
              <Link
                href={service.href}
                className={cn(
                  "pointer-events-auto relative z-20 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider transition-colors",
                  theme.accent,
                )}
              >
                Explore {service.name}
                <ArrowUpRight className="size-3.5" />
              </Link>
            </div>
          )}
        </div>

        <div className="hidden pointer-events-none absolute inset-x-0 top-0 z-30 md:flex items-start justify-between gap-3 p-4">
          <span className="inline-flex -rotate-2 items-center gap-2 rounded-full bg-[#FF8A5C] px-3.5 py-1.5 text-[0.65rem] font-extrabold tracking-[0.16em] text-white uppercase shadow-md">
            <Sparkle aria-hidden="true" className="size-3" />
            {project.client}
          </span>

          <div className="flex flex-col items-end gap-2">
            <span className="inline-flex rotate-1 items-center rounded-full border-2 border-dashed border-[#FFF4DE]/60 bg-[#132B3F]/80 px-3.5 py-1.5 text-[0.65rem] font-extrabold tracking-[0.16em] text-[#FFF4DE] uppercase backdrop-blur-xs">
              {service?.name}
            </span>

            {project.website ? (
              <a
                href={project.website}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden pointer-events-auto md:inline-flex -rotate-1 items-center gap-1.5 rounded-full bg-[#FFD84D] px-3.5 py-1.5 text-[0.65rem] font-extrabold tracking-[0.16em] text-[#132B3F] uppercase shadow-md transition-transform duration-300 hover:rotate-0 motion-reduce:transition-none"
              >
                Visit website
                <ArrowUpRight aria-hidden="true" className="size-3.5" />
              </a>
            ) : null}
          </div>
        </div>
      </article>
    </div>
  );
}

function StatInline({
  value,
  label,
  color,
}: {
  value: string;
  label: string;
  color: string;
}) {
  return (
    <div className="flex items-baseline gap-2">
      <div
        className="text-xl sm:text-2xl font-black tabular-nums tracking-tight"
        style={{ color }}
      >
        {value}
      </div>
      <div className="text-[0.7rem] sm:text-xs font-semibold text-[#132B3F]/60 uppercase tracking-wider line-clamp-1">
        {label}
      </div>
    </div>
  );
}
