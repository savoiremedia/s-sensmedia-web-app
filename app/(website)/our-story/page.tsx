import type { Metadata } from "next";
import { openGraphPage, twitterPage } from "../_lib/meta";
import AboutHero from "./_components/AboutHero";
import BrandCarousel from "./_components/BrandCarousel";
import CeoStory from "./_components/CeoStory";
import ExperienceStory from "./_components/ExperienceStory";
import MissionVision from "./_components/MissionVision";
import StoryCta from "./_components/StoryCta";
import Testimonials from "./_components/Testimonials";
import WhyChooseUs from "./_components/WhyChooseUs";
import WorkProcess from "./_components/WorkProcess";

export const metadata: Metadata = {
  title: "Our Story - S-Sense Media",
  description:
    "How S-Sense Media went from a two-person studio in Mumbai to a full team for branding, video editing, marketingh and web - and how we'd work with you.",
  openGraph: openGraphPage({
    title: "Our Story - S-Sense Media",
    description:
      "How S-Sense Media went from a two-person studio in Mumbai to a full team for branding, video editing, marketingh and web - and how we'd work with you.",
    url: "/our-story",
    type: "website",
  }),
  twitter: twitterPage({
    title: "Our Story - S-Sense Media",
    description:
      "How S-Sense Media went from a two-person studio in Mumbai to a full team for branding, video editing, marketingh and web - and how we'd work with you.",
  }),
};

export default function OurStory() {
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
          name: "Our Story",
          item: "https://www.s-sensemedia.com/our-story",
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Who is S-Sense Media?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "S-Sense Media is a creative and digital marketing agency based in Ambernath, Mumbai. We build the brand, run the campaigns behind it and design the website it lives in, all with one team.",
          },
        },
        {
          "@type": "Question",
          name: "How long has S-Sense Media been in business?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We have been in business for 5+ years. In that time, our team of 25+ members has served 100+ brands and delivered 120+ projects across India.",
          },
        },
        {
          "@type": "Question",
          name: "What makes S-Sense Media different from other agencies?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We start with strategy before creative, so design and content follow a plan instead of a mood board. Strategy, design, content, editing and performance sit in one team, so nothing gets diluted in handoffs. Senior people scope and review the work, and our reports are written in plain language, covering what we spent, what it returned and what we are changing next.",
          },
        },
        {
          "@type": "Question",
          name: "Where is S-Sense Media located, and do you work with brands outside Mumbai?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Our team is based in Ambernath, Mumbai, India. We work with brands across India.",
          },
        },
      ],
    },
  ];
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <AboutHero />
      <ExperienceStory />
      <CeoStory />
      <MissionVision />
      <WhyChooseUs />
      <WorkProcess />
      <BrandCarousel />
      <Testimonials />
      <StoryCta />
    </>
  );
}
