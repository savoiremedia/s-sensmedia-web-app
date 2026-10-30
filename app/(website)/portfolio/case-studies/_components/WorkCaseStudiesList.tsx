"use client";

import { useMemo, useState } from "react";
import { ScrollStagger } from "@/components/ScrollReveal";
import ScrollShape from "@/components/ScrollShape";
import { DoodleLayer, Sparkle } from "@/app/(website)/_components/Doodles";
import FilterTabs from "./FilterTabs";
import CategorySection from "./CategorySection";
import EmptyState from "./EmptyState";
import { buildSections, CATEGORIES } from "@/lib/constant/case-study";
import type { Project } from "@/lib/constant/portfolio";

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

  const sectionsWithDepth = useMemo(() => {
    return buildSections(filteredProjects, activeCategory);
  }, [filteredProjects, activeCategory]);

  return (
    <div className="relative isolate mt-12 lg:mt-16">
      {/* Background Doodle Layer */}
      <DoodleLayer className="pointer-events-none">
        <ScrollShape
          rotate={38}
          drift={0.06}
          className="absolute top-20 left-[3%] hidden size-5 text-[#FF8A5C]/40 md:block"
        >
          <Sparkle className="doodle-drift size-full" />
        </ScrollShape>
        <ScrollShape
          rotate={-32}
          drift={-0.05}
          className="absolute bottom-20 right-[3%] hidden size-4 text-[#FFD84D]/30 md:block"
        >
          <Sparkle className="doodle-drift size-full" />
        </ScrollShape>
        <Sparkle
          aria-hidden="true"
          className="doodle-drift absolute top-1/2 left-[48%] hidden size-3 text-[#FFF4DE]/20 lg:block"
          style={{ animationDelay: "2.4s" }}
        />
      </DoodleLayer>

      {/* Filter Tabs */}
      <FilterTabs
        projects={projects}
        activeCategory={activeCategory}
        onChange={setActiveCategory}
      />

      {/* Case Study Sections */}
      <div className="mt-12 lg:mt-16">
        {sectionsWithDepth.length === 0 ? (
          <EmptyState onReset={() => setActiveCategory("all")} />
        ) : (
          <ScrollStagger className="space-y-20 lg:space-y-28">
            {sectionsWithDepth.map((section, sectionIndex) => (
              <CategorySection
                key={section.id}
                section={section}
                sectionIndex={sectionIndex}
              />
            ))}
          </ScrollStagger>
        )}
      </div>
    </div>
  );
}