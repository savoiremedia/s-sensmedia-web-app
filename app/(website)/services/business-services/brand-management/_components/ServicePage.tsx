import { Suspense } from "react";
import BusinessServiceHero from "@/app/(website)/_components/BusinesssServiceHero";
import CtaBand from "@/components/CtaBand";
import LocationLinks from "@/components/LocationLinks";
import RelatedServices from "@/components/RelatedServices";
import PartnerBenefits from "./PartnerBenefits";
import PositioningStatement from "./PositioningStatement";
import WhyChooseMatrix from "./WhyChooseMatrix";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.s-sensemedia.com";
const SERVICE_PATH = "/services/business-services/brand-management";

/**
 * Body of the brand management page. The default (Ambernath) page and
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
          name: "Brand Management",
          item: serviceUrl,
        },
        ...(locationUrl
          ? [
              {
                "@type": "ListItem",
                position: 3,
                name: `Brand Management in ${location}`,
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
          name: "What does brand management include?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Brand management covers the full journey of a brand: positioning, identity, content and the campaigns that carry them. S-Sense Media builds, manages and grows brands end to end.",
          },
        },
        {
          "@type": "Question",
          name: "Where does S-Sense Media start when building a brand?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We start with positioning. In-depth research on market trends and customer behaviour shapes a clear position your competitors cannot copy. Messaging, identity and every campaign then build on it.",
          },
        },
        {
          "@type": "Question",
          name: "How can brand management help my business?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It gives you a consistent look and voice across your website, social media and every customer touchpoint. It also builds brand equity, creates loyal customers who return and recommend you, and keeps you out of the price war with creative positioning. As markets change, the brand stays current without losing what makes it recognisable.",
          },
        },
        {
          "@type": "Question",
          name: `Why choose S-Sense Media for brand management in ${location}?`,
          acceptedAnswer: {
            "@type": "Answer",
            text: "We bring sector experience across industries, strategies tailored to your business goals and one plan across online and offline. We use real-time analytics on every brand campaign and keep communication open at every stage. The first conversation is free.",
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
        eyeBrow="Brand strategy &amp; identity"
        title="Brand management that makes you the obvious choice"
        description={`Looking for the brand management best company in ${location}? A brand is more than a tagline and a logo - it's the reason people come back. We build, manage and grow brands end to end: positioning, identity, content and the campaigns that carry them.`}
        primaryLink="/contact-us"
        primaryText="Get a free quote"
        secondaryLink="/portfolio"
        secondaryText=" See our case studies"
      />
      <PositioningStatement location={location} />
      <PartnerBenefits />
      <WhyChooseMatrix />
      <Suspense fallback={null}>
        <LocationLinks
          serviceSlug="brand-management"
          locationSlug={locationSlug}
        />
      </Suspense>
      <RelatedServices
        current="/services/business-services/brand-management"
        locationSlug={locationSlug}
      />
      <CtaBand
        heading="Ready to build a brand people remember?"
        description={`Tell us where the brand stands today - we'll tell you what we'd do about it. The first conversation is free. Partner with ${location}'s best company for brand management.`}
        primary={{ label: "Get a free quote", href: "/contact-us" }}
      />
    </>
  );
}
