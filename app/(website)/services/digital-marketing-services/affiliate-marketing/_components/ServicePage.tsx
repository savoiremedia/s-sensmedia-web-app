import { Suspense } from "react";
import BusinessServiceHero from "@/app/(website)/_components/BusinesssServiceHero";
import CtaBand from "@/components/CtaBand";
import LocationLinks from "@/components/LocationLinks";
import RelatedServices from "@/components/RelatedServices";
import ProgrammeIntro from "./ProgrammeIntro";
import ProgrammeLedger from "./ProgrammeLedger";
import ReferralPanel from "./ReferralPanel";
import WhyAffiliate from "./WhyAffiliate";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.s-sensemedia.com";
const SERVICE_PATH = "/services/digital-marketing-services/affiliate-marketing";

/**
 * Body of the affiliate marketing page. The default (Ambernath) page and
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
          name: "Affiliate Marketing",
          item: serviceUrl,
        },
        ...(locationUrl
          ? [
              {
                "@type": "ListItem",
                position: 3,
                name: `Affiliate Marketing in ${location}`,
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
          name: "What is affiliate marketing and how does it work?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Affiliate marketing is a performance-based marketing strategy where partners earn commissions by promoting products or services through unique referral links.",
          },
        },
        {
          "@type": "Question",
          name: "How can I become an affiliate partner with S-Sense Media?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You can join the S-Sense Media affiliate programme by submitting your interest and connecting with the team to explore partnership opportunities.",
          },
        },
        {
          "@type": "Question",
          name: "How do affiliate partners earn commissions?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Affiliate partners earn commissions on qualified leads or sales generated through their unique referral links, with performance tracked through a dashboard.",
          },
        },
        {
          "@type": "Question",
          name: "What are the benefits of affiliate marketing for businesses?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Affiliate marketing helps businesses expand their reach, attract targeted audiences, increase brand awareness, and generate sales with performance-based costs.",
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
        eyeBrow="Affiliate marketing"
        title="Extra earning potential: become an affiliate partner."
        description={`Partner with the affiliate marketing best company in ${location} - unlock a world of revenue opportunities - whether you're a seasoned marketer or just starting, we equip you with the tools and support to maximize your earning`}
        primaryLink="/contact-us"
        primaryText="Become an affiliate"
        secondaryLink="/portfolio"
        secondaryText="See our case studies"
      />
      <ProgrammeIntro location={location} />
      <ReferralPanel />
      <ProgrammeLedger />
      <WhyAffiliate />
      <Suspense fallback={null}>
        <LocationLinks
          serviceSlug="affiliate-marketing"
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
        heading="Join the affiliate programme today."
        description={`Tell us where your audience is - we'll tell you what the programme could pay. The first conversation is free. Join ${location}'s best company for affiliate marketing.`}
        primary={{ label: "Become an affiliate", href: "/contact-us" }}
      />
    </>
  );
}
