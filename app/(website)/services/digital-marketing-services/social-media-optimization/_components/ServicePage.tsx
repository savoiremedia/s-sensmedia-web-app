import { Suspense } from "react";
import BusinessServiceHero from "@/app/(website)/_components/BusinesssServiceHero";
import CrossedRibbons from "@/components/CrossedRibbons";
import CtaBand from "@/components/CtaBand";
import LocationLinks from "@/components/LocationLinks";
import RelatedServices from "@/components/RelatedServices";
import { RIBBON_WORDS } from "@/lib/constant/social-media-optimization";
import ContentCalendar from "./ContentCalendar";
import SmoOutcomes from "./SmoOutcomes";
import WhyChooseSmo from "./WhyChooseSmo";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.s-sensemedia.com";
const SERVICE_PATH =
  "/services/digital-marketing-services/social-media-optimization";

/**
 * Body of the social media optimization page. The default (Ambernath) page and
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
          name: "Social Media Optimization",
          item: serviceUrl,
        },
        ...(locationUrl
          ? [
              {
                "@type": "ListItem",
                position: 3,
                name: `Social Media Optimization in ${location}`,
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
          name: "How can social media optimization improve the discoverability of a business profile?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "SMO improves profile information, keyword placement, hashtags, content structure, and consistency to make business profiles easier to discover.",
          },
        },
        {
          "@type": "Question",
          name: "Does social media optimization help businesses grow without relying entirely on paid promotions?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, optimized profiles and relevant content can improve organic visibility, attract potential followers, and encourage audience engagement without depending entirely on paid campaigns.",
          },
        },
        {
          "@type": "Question",
          name: "What should be optimized when a business receives profile visits but very few followers?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The profile bio, branding, content relevance, highlights, pinned posts, and calls to action should be reviewed to encourage visitors to follow the account.",
          },
        },
        {
          "@type": "Question",
          name: "How is social media optimization performance measured?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Performance can be evaluated through profile visits, organic reach, follower growth, content interactions, shares, saves, and audience engagement.",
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
        title="Grow reach with social media optimization."
        description={`Grow with the social media optimization best company in ${location}. A strong social media presence is essential, not an extravagance. We navigate the changing landscape with data-driven optimization - so your reach keeps growing.`}
        primaryText="Get a free audit"
        primaryLink="/contact-us"
        secondaryText="See our case studies"
        secondaryLink="/portfolio/"
      />
      <ContentCalendar />
      <WhyChooseSmo location={location} />
      <CrossedRibbons
        words={RIBBON_WORDS}
        className="border-t bg-white py-12 md:py-16"
      />
      <SmoOutcomes />
      <Suspense fallback={null}>
        <LocationLinks
          serviceSlug="social-media-optimization"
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
        heading="Ready to make every week count?"
        description={`Tell us what you're posting today - we'll tell you what we'd schedule instead. The first conversation is free. Grow with ${location}'s best company for social media optimization.`}
        primary={{ label: "Get a free audit", href: "/contact-us" }}
      />
    </>
  );
}
