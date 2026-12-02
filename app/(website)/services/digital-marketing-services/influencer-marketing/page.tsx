import type { Metadata } from "next";
import { openGraphPage, twitterPage } from "../../../_lib/meta";
import BusinessServiceHero from "@/app/(website)/_components/BusinesssServiceHero";
import CtaBand from "@/components/CtaBand";
import RelatedServices from "@/components/RelatedServices";
import CollaborationSteps from "./_components/CollaborationSteps";
import MatchBand from "./_components/MatchBand";
import TheNetwork from "./_components/TheNetwork";
import WhatYouGet from "./_components/WhatYouGet";
import WhyChoose from "./_components/WhyChoose";

export const metadata: Metadata = {
  title:
    "Influencer Marketing Company in Ambernath | Best Company in Ambernath",
  description:
    "S-Sense Media is the best influencer marketing company in Ambernath - strategic influencer collaborations, briefed, produced and measured end to end.",
  keywords: [
    "Influencer Marketing best company in Ambernath",
    "influencer marketing company in Ambernath",
    "best company in Ambernath",
  ],
  openGraph: openGraphPage({
    title:
      "Influencer Marketing Company in Ambernath | Best Company in Ambernath",
    description:
      "S-Sense Media is the best influencer marketing company in Ambernath - strategic influencer collaborations, briefed, produced and measured end to end.",
    url: "/services/digital-marketing-services/influencer-marketing",
  }),
  twitter: twitterPage({
    title:
      "Influencer Marketing Company in Ambernath | Best Company in Ambernath",
    description:
      "S-Sense Media is the best influencer marketing company in Ambernath - strategic influencer collaborations, briefed, produced and measured end to end.",
  }),
};

export default function InfluencerMarketing() {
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
          name: "Influencer Marketing",
          item: "https://www.s-sensemedia.com/services/digital-marketing-services/influencer-marketing",
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is influencer marketing?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Influencer marketing promotes brands through content creators who have an engaged audience and can influence purchasing decisions.",
          },
        },
        {
          "@type": "Question",
          name: "What influencer marketing services does S-Sense Media provide?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "S-Sense Media helps businesses with influencer identification, campaign planning, creator collaborations, content promotion, and campaign management.",
          },
        },
        {
          "@type": "Question",
          name: "How does influencer marketing benefit businesses?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It helps increase brand awareness, build audience trust, improve engagement, and reach potential customers.",
          },
        },
        {
          "@type": "Question",
          name: "How does S-Sense Media choose the right influencers for a brand?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "S-Sense Media considers audience relevance, engagement, content quality, and brand compatibility when selecting influencers for campaigns.",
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
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <BusinessServiceHero
        eyeBrow="Influencer marketing"
        title="Influencer marketing that reaches the right people."
        description="Work with the influencer marketing best company in Ambernath - we act as matchmakers in the influencer sphere — selecting the ideal collaboration for your brand, audience and goals, then running it end to end."
        primaryLink="/contact-us"
        primaryText="Get a free trial"
        secondaryLink="/portfolio"
        secondaryText="See our case studies"
      />
      <TheNetwork />
      <MatchBand />
      <CollaborationSteps />
      <WhyChoose />
      <WhatYouGet />
      <RelatedServices
        current="/services/digital-marketing-services/influencer-marketing"
        group={{
          prefix: "/services/digital-marketing-services/",
          label: "Other digital marketing services",
        }}
      />
      <CtaBand
        heading="Ready to find your creator match?"
        description="Tell us who you want to reach — we'll tell you who we'd put in front of them. The first conversation is free. Work with Ambernath's best company for influencer marketing."
        primary={{ label: "Get a free trial", href: "/contact-us" }}
        secondary={{
          label: "See our case studies",
          href: "/portfolio",
        }}
      />
    </>
  );
}
