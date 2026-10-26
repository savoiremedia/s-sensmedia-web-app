import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import { getProjects } from "@/lib/constant/portfolio";
import WorkHeader from "../_components/WorkHeader";
import WorkCaseStudiesList from "../_components/WorkCaseStudiesList";

export const metadata: Metadata = {
  title: "Case Studies - S-Sense Media",
  description:
    "The longer version - challenge, approach and results for projects across search, social, creative and build.",
};

export default function CaseStudies() {
  const projects = getProjects();

  return (
    <section className="pb-14 md:px-10 md:pb-20">
      <WorkHeader
        title="Case studies"
        lede="The written record - what the client walked in with, what we changed, and what the numbers did afterwards. Same projects as Our Work, at reading length."
        countLabel={`${projects.length} case studies`}
        metaLabel="Updated as projects ship"
      />

      <Reveal delay={0.08}>
        <WorkCaseStudiesList projects={projects} />
      </Reveal>
    </section>
  );
}
