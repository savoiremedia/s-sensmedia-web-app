import { Suspense } from "react";
import BusinessServiceHero from "@/app/(website)/_components/BusinesssServiceHero";
import CrossedRibbons from "@/components/CrossedRibbons";
import CtaBand from "@/components/CtaBand";
import LocationLinks from "@/components/LocationLinks";
import RelatedServices from "@/components/RelatedServices";
import { HASHTAG_RIBBON } from "@/lib/constant/social-media-marketing";
import DifferentiatorSheet from "./DifferentiatorSheet";
import FeedList from "./FeedList";
import ServicesAccordion from "./ServicesAccordion";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.s-sensemedia.com";
const SERVICE_PATH =
  "/services/digital-marketing-services/social-media-marketing";

/**
 * Body of the social media marketing page. The default (Ambernath) page and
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
          name: "Social Media Marketing",
          item: serviceUrl,
        },
        ...(locationUrl
          ? [
              {
                "@type": "ListItem",
                position: 3,
                name: `Social Media Marketing in ${location}`,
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <BusinessServiceHero
        title="Ignite your business into a brand with social media."
        description={`Partner with the social media marketing best company in ${location} - a strategically planned presence that expands your voice, starts daily conversations and turns followers into brand evangelists.`}
        primaryText="Get a free audit"
        primaryLink="/contact-us"
        secondaryText=" See our case studies"
        secondaryLink="/portfolio/"
      />
      <FeedList location={location} />
      <CrossedRibbons words={HASHTAG_RIBBON} className="border-t" />
      <DifferentiatorSheet />
      <ServicesAccordion />
      <Suspense fallback={null}>
        <LocationLinks
          serviceSlug="social-media-marketing"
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
        heading="Ready to turn followers into fans?"
        description={`Tell us where your presence stands today - we'll tell you what we'd do about it. The first conversation is free. Partner with ${location}'s best company for social media marketing.`}
        primary={{ label: "Get a free audit", href: "/contact-us" }}
      />
    </>
  );
}
