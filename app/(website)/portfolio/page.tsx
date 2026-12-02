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
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.s-sensemedia.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Portfolio",
          item: "https://www.s-sensemedia.com/portfolio",
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What types of projects can I explore in the S-Sense Media portfolio?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The portfolio showcases creative and digital projects across website development, branding, graphic designing, SEO, and digital marketing.",
          },
        },
        {
          "@type": "Question",
          name: "Can I find examples of work completed for businesses in different industries?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, the portfolio highlights projects across different business categories, demonstrating varied creative approaches and digital solutions.",
          },
        },
        {
          "@type": "Question",
          name: "How can I understand whether S-Sense Media's work matches my business requirements?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You can review relevant project samples, design styles, digital solutions, and industry-specific work to evaluate their suitability for your business goals.",
          },
        },
        {
          "@type": "Question",
          name: "Can businesses discuss a project similar to the ones featured in the portfolio?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, businesses can contact S-Sense Media to discuss their requirements, explore suitable creative solutions, and understand how a similar project could be developed.",
          },
        },
      ],
    },
  ];
  const projects = getProjects();

  return (
    <div className="pb-14 md:px-10 md:pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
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
