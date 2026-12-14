import type { Metadata } from "next";
import { openGraphPage, twitterPage } from "../../../_lib/meta";
import BusinessServiceHero from "@/app/(website)/_components/BusinesssServiceHero";
import CrossedRibbons from "@/components/CrossedRibbons";
import CtaBand from "@/components/CtaBand";
import RelatedServices from "@/components/RelatedServices";
import ServiceHero from "@/components/ServiceHero";
import { HASHTAG_RIBBON } from "@/lib/constant/social-media-marketing";
import DifferentiatorSheet from "./_components/DifferentiatorSheet";
import FeedList from "./_components/FeedList";
import ServicesAccordion from "./_components/ServicesAccordion";

export const metadata: Metadata = {
  title:
    "Social Media Marketing Company in Ambernath | Best Company in Ambernath",
  description:
    "S-Sense Media is the best social media marketing company in Ambernath - a strategically planned social presence that turns followers into brand evangelists.",
  keywords: [
    "Social Media Marketing best company in Ambernath",
    "social media marketing company in Ambernath",
    "best company in Ambernath",
  ],
  openGraph: openGraphPage({
    title:
      "Social Media Marketing Company in Ambernath | Best Company in Ambernath",
    description:
      "S-Sense Media is the best social media marketing company in Ambernath - a strategically planned social presence that turns followers into brand evangelists.",
    url: "/services/digital-marketing-services/social-media-marketing",
  }),
  twitter: twitterPage({
    title:
      "Social Media Marketing Company in Ambernath | Best Company in Ambernath",
    description:
      "S-Sense Media is the best social media marketing company in Ambernath - a strategically planned social presence that turns followers into brand evangelists.",
  }),
};

export default function SocialMediaMarketing() {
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
          name: "Social Media Marketing",
          item: "https://www.s-sensemedia.com/services/digital-marketing-services/social-media-marketing",
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "How can a business maintain consistent social media engagement without posting every day?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A planned content calendar, relevant posts, interactive stories, and regular audience engagement help businesses maintain an active social media presence without daily posting.",
          },
        },
        {
          "@type": "Question",
          name: "Can social media marketing help convert followers into actual customers?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, strategic content, targeted campaigns, clear calls to action, and engaging brand communication can encourage followers to explore services and make enquiries.",
          },
        },
        {
          "@type": "Question",
          name: "How do you identify which type of content works best for a brand on social media?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Content performance is evaluated through reach, saves, shares, comments, clicks, and audience responses to identify what resonates with the target audience.",
          },
        },
        {
          "@type": "Question",
          name: "Can S-Sense Media manage social media campaigns across multiple platforms?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, S-Sense Media supports social media strategy, content creation, scheduling, community management, advertising, and performance reporting across platforms.",
          },
        },
      ],
    },
  ];
  return (
    <>
      <BusinessServiceHero
        title="Ignite your business into a brand with social media."
        description="Partner with the social media marketing best company in Ambernath - a strategically planned presence that expands your voice, starts daily conversations and turns followers into brand evangelists."
        primaryText="Get a free audit"
        primaryLink="/contact-us"
        secondaryText=" See our case studies"
        secondaryLink="/portfolio/"
      />
      <FeedList />
      <CrossedRibbons words={HASHTAG_RIBBON} className="border-t" />
      <DifferentiatorSheet />
      <ServicesAccordion />
      <RelatedServices
        current="/services/digital-marketing-services/social-media-marketing"
        group={{
          prefix: "/services/digital-marketing-services/",
          label: "Other digital marketing services",
        }}
      />
      <CtaBand
        heading="Ready to turn followers into fans?"
        description="Tell us where your presence stands today - we'll tell you what we'd do about it. The first conversation is free. Partner with Ambernath's best company for social media marketing."
        primary={{ label: "Get a free audit", href: "/contact-us" }}
      />
    </>
  );
}
