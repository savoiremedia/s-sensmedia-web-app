"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Filter, FolderOpen, Layers } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import RollingText from "@/components/RollingText";
import { getServiceBySlug, type Project } from "@/lib/constant/portfolio";
import { cn } from "@/lib/utils";
import CountUp from "../../_components/CountUp";
import { Sparkle } from "../../_components/Doodles";

const TAB_INKS = [
  {
    tab: "bg-[#FF8A5C] text-white shadow-[#FF8A5C]/30",
    accent: "text-[#FF8A5C]",
    border: "group-hover:border-[#FF8A5C]/60",
    glow: "bg-[#FF8A5C]/15",
  },
  {
    tab: "bg-[#FFD84D] text-[#132B3F] shadow-[#FFD84D]/30",
    accent: "text-[#FFD84D]",
    border: "group-hover:border-[#FFD84D]/60",
    glow: "bg-[#FFD84D]/15",
  },
  {
    tab: "bg-primary text-primary-foreground shadow-primary/30",
    accent: "text-primary",
    border: "group-hover:border-primary/60",
    glow: "bg-primary/15",
  },
  {
    tab: "bg-[#FFF4DE] text-[#132B3F] shadow-black/10",
    accent: "text-[#FFF4DE]",
    border: "group-hover:border-[#FFF4DE]/60",
    glow: "bg-[#FFF4DE]/10",
  },
] as const;

type CategoryFilter = {
  id: string;
  label: string;
  services?: string[];
};

const CATEGORIES: CategoryFilter[] = [
  { id: "all", label: "All Case Files" },
  {
    id: "search-marketing",
    label: "Search & Paid Ads",
    services: ["search-engine-marketing", "paid-advertising"],
  },
  {
    id: "social-media",
    label: "Social & Influencer",
    services: [
      "social-media-marketing",
      "influencer-marketing",
      "social-media-optimization",
    ],
  },
  {
    id: "ecommerce",
    label: "E-Commerce Funnels",
    services: ["e-commerce-marketing", "affiliate-marketing"],
  },
  {
    id: "branding",
    label: "Brand & Creative",
    services: ["branding", "graphic-designing-video-editing", "consultant"],
  },
  {
    id: "web-dev",
    label: "Web & Development",
    services: ["designing-development", "search-engine-optimization"],
  },
];

export default function WorkCaseStudiesList({
  projects,
}: {
  projects: Project[];
}) {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const filteredProjects = useMemo(() => {
    if (activeCategory === "all") return projects;
    const cat = CATEGORIES.find((c) => c.id === activeCategory);
    if (!cat?.services) return projects;
    return projects.filter((p) => cat.services?.includes(p.service));
  }, [projects, activeCategory]);

  return (
    <div className="mt-12 lg:mt-16">
      <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
          <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#132B3F]/70 dark:text-[#FFF4DE]/70">
            <Filter className="size-3.5" />
            Filter by:
          </span>

          {CATEGORIES.map((cat, catIndex) => {
            const count =
              cat.id === "all"
                ? projects.length
                : projects.filter((p) => cat.services?.includes(p.service)).length;

            const isSelected = activeCategory === cat.id;

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition-all duration-300",
                  isSelected
                    ? "bg-[#132B3F] text-[#FFF4DE] shadow-md dark:bg-primary dark:text-primary-foreground motion-safe:scale-105"
                    : "border border-border bg-muted/40 text-muted-foreground hover:border-foreground/30 hover:text-foreground",
                  catIndex % 2 === 0
                    ? "motion-safe:hover:-rotate-1"
                    : "motion-safe:hover:rotate-1",
                )}
              >
                <span>{cat.label}</span>
                <span
                  className={cn(
                    "rounded-full px-1.5 py-0.5 text-[0.65rem] tabular-nums font-extrabold",
                    isSelected
                      ? "bg-white/20 text-white"
                      : "bg-muted text-foreground/70",
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

      
      </div>

      <ul className="relative isolate flex flex-col gap-10 pb-20 sm:gap-14">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, index) => {
            const service = getServiceBySlug(project.service);
            const styleTheme = TAB_INKS[index % TAB_INKS.length];
            const stat1 = project.stats[0];
            const stat2 = project.stats[1];

            const challengeBlock = project.body.find((b, idx) => {
              if (b.type !== "paragraph") return false;
              const prev = project.body[idx - 1];
              return prev?.type === "heading" && prev.text.toLowerCase().includes("challenge");
            });
            const challengeText =
              challengeBlock && "text" in challengeBlock ? challengeBlock.text : null;

            return (
              <motion.li
                key={project.slug}
                id={`dossier-${project.slug}`}
                layout
                initial={{ opacity: 0, y: 35 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{
                  duration: 0.5,
                  delay: Math.min(index * 0.06, 0.3),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="sticky transition-transform duration-300 ease-out"
                style={{
                  top: `calc(5.25rem + ${Math.min(index * 22, 220)}px)`,
                  zIndex: index + 10,
                }}
              >
                {/* Physical Folder Tab Header */}
                <div className="relative z-10 -mb-px flex items-end justify-between px-3 sm:px-6">
                  {/* Protruding Tab */}
                  <div
                    className={cn(
                      "inline-flex items-center gap-2 sm:gap-3 rounded-t-2xl px-4 py-2 sm:px-6 sm:py-2.5 font-mono text-xs font-black tracking-wider uppercase shadow-xl transition-all duration-300",
                      styleTheme.tab,
                    )}
                  >
                    <FolderOpen className="size-3.5 sm:size-4 shrink-0" />
                    <span>CASE #{String(index + 1).padStart(2, "0")}</span>
                    <span className="opacity-40">/</span>
                    <span className="font-sans font-bold truncate max-w-[140px] sm:max-w-[220px]">
                      {project.client}
                    </span>
                    <span className="hidden sm:inline-block rounded-full bg-black/15 px-2 py-0.5 text-[0.65rem] font-bold">
                      {project.year}
                    </span>
                  </div>

                  <div className="hidden sm:flex items-center gap-2 pb-2 text-[0.7rem] font-black tracking-widest text-[#FFF4DE]/60 uppercase">
                    <span className="size-2 rounded-full bg-[#FFD84D] animate-pulse" />
                    <span>{service?.name}</span>
                  </div>
                </div>

                <div
                  className={cn(
                    "group relative overflow-hidden rounded-3xl sm:rounded-4xl border-2 border-[#132B3F]/20 bg-[#132B3F] text-[#FFF4DE] p-6 sm:p-8 lg:p-10 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.6)] backdrop-blur-md transition-all duration-500",
                    styleTheme.border,
                  )}
                >
                  <div
                    aria-hidden="true"
                    className="hero-dots hero-dots--light absolute inset-0 opacity-20 pointer-events-none"
                  />

                  <div
                    aria-hidden="true"
                    className={cn(
                      "pointer-events-none absolute -top-24 -right-24 size-80 rounded-full blur-3xl opacity-40 transition-opacity duration-500 group-hover:opacity-90",
                      styleTheme.glow,
                    )}
                  />

                  <div className="relative z-10 grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
                    <div className="flex flex-col justify-between lg:col-span-7">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                          <span
                            className={cn(
                              "text-xs font-black tracking-[0.2em] uppercase flex items-center gap-1.5",
                              styleTheme.accent,
                            )}
                          >
                            <Sparkle className="size-3" />
                            {project.client}
                          </span>

                          <span aria-hidden="true" className="h-3 w-px bg-white/20" />

                          <span className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-[0.65rem] font-extrabold uppercase tracking-wider text-[#FFF4DE]/90 backdrop-blur-xs">
                            {service?.name}
                          </span>

                          <span className="sm:hidden text-xs tabular-nums text-[#FFF4DE]/60">
                            {project.year}
                          </span>
                        </div>

                        <h2 className="mt-4 text-2xl sm:text-3xl lg:text-[2.1rem] leading-[1.12] font-black tracking-tight text-[#FFF4DE] transition-colors duration-300 group-hover:text-primary">
                          <Link
                            href={`/portfolio/case-studies/${project.slug}`}
                            className="outline-none focus-visible:underline"
                          >
                            {project.title}
                          </Link>
                        </h2>

                        <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#FFF4DE]/75 line-clamp-3">
                          {project.excerpt}
                        </p>

                        {challengeText && (
                          <div className="mt-4 hidden sm:flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/5 p-3 text-xs leading-relaxed text-[#FFF4DE]/80 backdrop-blur-xs">
                            <CheckCircle2 className="size-4 shrink-0 text-[#FFD84D] mt-0.5" />
                            <p className="line-clamp-2">
                              <strong className="text-[#FFF4DE]">The Challenge: </strong>
                              {challengeText}
                            </p>
                          </div>
                        )}
                      </div>

                      <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4">
                        {stat1 && (
                          <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5 sm:p-4 backdrop-blur-xs transition-all duration-300 group-hover:border-white/20">
                            <div className="text-xl sm:text-2xl lg:text-3xl font-black tabular-nums tracking-tight text-[#FFD84D]">
                              <CountUp value={stat1.value} duration={2.2} />
                            </div>
                            <div className="mt-1 text-[0.7rem] sm:text-xs font-semibold text-[#FFF4DE]/70 uppercase tracking-wider line-clamp-1">
                              {stat1.label}
                            </div>
                          </div>
                        )}

                        {stat2 && (
                          <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5 sm:p-4 backdrop-blur-xs transition-all duration-300 group-hover:border-white/20">
                            <div className="text-xl sm:text-2xl lg:text-3xl font-black tabular-nums tracking-tight text-[#FF8A5C]">
                              <CountUp value={stat2.value} duration={2.6} delay={0.15} />
                            </div>
                            <div className="mt-1 text-[0.7rem] sm:text-xs font-semibold text-[#FFF4DE]/70 uppercase tracking-wider line-clamp-1">
                              {stat2.label}
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="mt-8 flex flex-wrap items-center gap-4">
                        <Link
                          href={`/portfolio/case-studies/${project.slug}`}
                          className="inline-flex items-center gap-2 rounded-full bg-[#FFF4DE] px-5 py-3 text-xs font-black uppercase tracking-wider text-[#132B3F] shadow-lg transition-all duration-300 hover:bg-[#FFD84D] hover:scale-105 active:scale-95"
                        >
                          <RollingText>Read full case study</RollingText>
                          <ArrowUpRight
                            aria-hidden="true"
                            className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          />
                        </Link>

                        {service?.href && (
                          <Link
                            href={service.href}
                            className="text-xs font-bold text-[#FFF4DE]/60 underline-offset-4 hover:text-[#FFF4DE] hover:underline"
                          >
                            Explore {service.name} →
                          </Link>
                        )}
                      </div>
                    </div>

                    <div className="lg:col-span-5">
                      <Link
                        href={`/portfolio/case-studies/${project.slug}`}
                        tabIndex={-1}
                        className="group/img relative block aspect-16/10 sm:aspect-16/10 lg:aspect-4/3 overflow-hidden rounded-2xl sm:rounded-3xl border border-white/10 bg-black/40 shadow-2xl"
                      >
                        <Image
                          src={project.cover.src}
                          alt={project.cover.alt}
                          fill
                          priority={index < 2}
                          sizes="(min-width: 1024px) 40vw, (min-width: 640px) 90vw, 100vw"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
                        />

                        <div className="absolute top-3 right-3 rounded-full bg-[#132B3F]/85 px-3 py-1 text-[0.65rem] font-bold text-[#FFF4DE] uppercase tracking-wider backdrop-blur-md border border-white/15">
                          {project.year} • Dossier
                        </div>
                        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/80 via-black/30 to-transparent p-4 sm:p-5">
                          <span className="text-xs font-black uppercase tracking-wider text-white">
                            Verified Case File
                          </span>
                          <span className="inline-flex items-center gap-1 text-[0.7rem] font-bold text-[#FFD84D]">
                            View Study
                            <ArrowUpRight className="size-3" />
                          </span>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ul>

      {filteredProjects.length === 0 && (
        <div className="rounded-3xl border border-dashed border-border bg-muted/20 p-12 text-center">
          <FolderOpen className="mx-auto size-12 text-muted-foreground/60" />
          <p className="mt-4 text-lg font-bold">No case studies found in this category.</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Try selecting a different filter above to explore our work archive.
          </p>
          <button
            type="button"
            onClick={() => setActiveCategory("all")}
            className="mt-6 inline-flex cursor-pointer items-center rounded-full bg-[#132B3F] px-5 py-2.5 text-xs font-bold text-white uppercase tracking-wider hover:bg-primary"
          >
            Show All 14 Studies
          </button>
        </div>
      )}
    </div>
  );
}
