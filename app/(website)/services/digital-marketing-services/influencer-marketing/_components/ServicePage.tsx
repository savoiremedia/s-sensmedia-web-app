import { Suspense } from "react";
import BusinessServiceHero from "@/app/(website)/_components/BusinesssServiceHero";
import CtaBand from "@/components/CtaBand";
import LocationLinks from "@/components/LocationLinks";
import RelatedServices from "@/components/RelatedServices";
import CollaborationSteps from "./CollaborationSteps";
import MatchBand from "./MatchBand";
import TheNetwork from "./TheNetwork";
import WhatYouGet from "./WhatYouGet";
import WhyChoose from "./WhyChoose";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.s-sensemedia.com";
const SERVICE_PATH =
  "/services/digital-marketing-services/influencer-marketing";

/**
 * Body of the influencer marketing page. The default (Ambernath) page and
 * every /<location> variant render this, with `location` swapped in.
 */
export default function ServicePage({
  location = "Ambernath",
  locationSlug,
}: {
  location?: string;
  locationSlug?: string;
}) {
  const serviceUrl = `${SITE_URL}${SERVICE_PATH}`;
  const locationUrl = locationSlug
    ? `${SITE_URL}${SERVICE_PATH}/${locationSlug}`
    : null;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${SITE_URL}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Influencer Marketing",
          item: serviceUrl,
        },
        ...(locationUrl
          ? [
              {
                "@type": "ListItem",
                position: 3,
                name: `Influencer Marketing in ${location}`,
                item: locationUrl,
              },
            ]
          : []),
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
        description={`Work with the influencer marketing best company in ${location} - we act as matchmakers in the influencer sphere — selecting the ideal collaboration for your brand, audience and goals, then running it end to end.`}
        primaryLink="/contact-us"
        primaryText="Get a free trial"
        secondaryLink="/portfolio"
        secondaryText="See our case studies"
      />
      <TheNetwork location={location} />
      <MatchBand />
      <CollaborationSteps />
      <WhyChoose />
      <WhatYouGet />
      <Suspense fallback={null}>
        <LocationLinks
          serviceSlug="influencer-marketing"
          locationSlug={locationSlug}
        />
      </Suspense>
      <RelatedServices
        current={SERVICE_PATH}
        locationSlug={locationSlug}
        group={{
          prefix: "/services/digital-marketing-services/",
          label: "Other digital marketing services",
        }}
      />
      <CtaBand
        heading="Ready to find your creator match?"
        description={`Tell us who you want to reach — we'll tell you who we'd put in front of them. The first conversation is free. Work with ${location}'s best company for influencer marketing.`}
        primary={{ label: "Get a free trial", href: "/contact-us" }}
        secondary={{
          label: "See our case studies",
          href: "/portfolio",
        }}
      />
    </>
  );
}
