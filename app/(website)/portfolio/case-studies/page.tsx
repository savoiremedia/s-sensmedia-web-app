import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/Reveal";
import { getProjects } from "@/lib/constant/portfolio";
import CaseStudiesHero from "../_components/CaseStudiesHero";
import WorkCaseStudiesList from "../_components/WorkCaseStudiesList";

export const metadata: Metadata = {
  title: "Case Studies - S-Sense Media",
  description:
    "The written record - challenge, approach and verified results for 14 projects across search, social, creative and engineering builds.",
};

export default function CaseStudies() {
  const projects = getProjects();

  return (
    <div className="pb-14 md:px-10 md:pb-20">
      <CaseStudiesHero total={projects.length} />

    
      <section aria-label="Case Study Archive Deck">
        <Reveal delay={0.08}>
          <WorkCaseStudiesList projects={projects} />
        </Reveal>
      </section>

      <CtaBand
        heading="Have a project that needs numbers like these?"
        description="Every case study above started with a brief, an audit, or a frank conversation about what wasn't scaling. Let's see what we can move together."
        primary={{ label: "Start your project", href: "/contact-us" }}
        secondary={{ label: "Explore services", href: "/services" }}
      />
    </div>
  );
}
