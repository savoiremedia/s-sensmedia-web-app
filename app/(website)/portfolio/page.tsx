import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/Reveal";
import { getProjects } from "@/lib/constant/portfolio";
import { openGraphPage, twitterPage } from "../_lib/meta";
import CaseStudiesHero from "./_components/CaseStudiesHero";
import WorkCaseStudiesList from "./_components/WorkCaseStudiesList";

export const metadata: Metadata = {
  title:
    "Digital Marketing Company Near Me | Portfolio & Case Studies — S-Sense Media, Ambernath",
  description:
    "Looking for a digital marketing company near me in Ambernath, Mumbai? S-Sense Media is the best company in Ambernath — explore verified case studies across search, social, brand and web development.",
  keywords: [
    "digital marketing company near me",
    "digital marketing company in Ambernath",
    "best digital marketing company near me",
    "best company in Ambernath",
    "digital marketing agency Ambernath",
  ],
  openGraph: openGraphPage({
    title:
      "Digital Marketing Company Near Me | Portfolio & Case Studies — S-Sense Media, Ambernath",
    description:
      "Looking for a digital marketing company near me in Ambernath, Mumbai? S-Sense Media is the best company in Ambernath — explore verified case studies across search, social, brand and web development.",
    url: "/portfolio",
    type: "website",
  }),
  twitter: twitterPage({
    title:
      "Digital Marketing Company Near Me | Portfolio & Case Studies — S-Sense Media, Ambernath",
    description:
      "Looking for a digital marketing company near me in Ambernath, Mumbai? S-Sense Media is the best company in Ambernath — explore verified case studies across search, social, brand and web development.",
  }),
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
        description="Every case study above started with a brief, an audit, or a frank conversation about what wasn't scaling. If you're searching for a digital marketing company near me, let's see what we can move together — the first conversation is free."
        primary={{ label: "Start your project", href: "/contact-us" }}
        secondary={{ label: "Explore services", href: "/services" }}
      />
    </div>
  );
}
