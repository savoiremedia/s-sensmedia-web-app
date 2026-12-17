import { Suspense } from "react";
import BusinessServiceHero from "@/app/(website)/_components/BusinesssServiceHero";
import CtaBand from "@/components/CtaBand";
import LocationLinks from "@/components/LocationLinks";
import RelatedServices from "@/components/RelatedServices";
import AdAnatomy from "./AdAnatomy";
import CampaignDeliverables from "./CampaignDeliverables";
import ChannelTable from "./ChannelTable";
import WhyChooseClaims from "./WhyChooseClaims";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.s-sensemedia.com";
const SERVICE_PATH = "/services/digital-marketing-services/paid-advertising";

/**
 * Body of the paid advertising page. The default (Ambernath) page and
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
          name: "Paid Advertising",
          item: serviceUrl,
        },
        ...(locationUrl
          ? [
              {
                "@type": "ListItem",
                position: 3,
                name: `Paid Advertising in ${location}`,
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
          name: "Can paid advertising help a business reach customers who are actively searching for its services?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, search advertising helps businesses appear in front of users searching for relevant products or services, making it easier to attract high-intent prospects.",
          },
        },
        {
          "@type": "Question",
          name: "How do you decide which advertising platform is suitable for a business?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Platform selection depends on the target audience, business goals, industry, budget, and customer behaviour. This helps create campaigns suited to the business's marketing needs.",
          },
        },
        {
          "@type": "Question",
          name: "What happens when paid ad campaigns receive clicks but generate very few enquiries?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Campaigns can be reviewed for audience targeting, ad messaging, keyword relevance, landing page experience, and conversion tracking to identify where potential customers are dropping off.",
          },
        },
        {
          "@type": "Question",
          name: "Can paid advertising campaigns be adjusted according to changing business budgets and goals?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, campaign budgets, audience targeting, bidding strategies, and ad creatives can be adjusted based on performance and changing business objectives.",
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
        eyeBrow="Paid advertising"
        title="Reach your target audience with powerful paid advertising."
        description={`Scale with the paid advertising best company in ${location} - unlock targeted advertising and real business growth — campaigns placed by research and analytics, not hope.`}
        primaryLink="/contact-us"
        primaryText="Get a free quote"
        secondaryLink="/portfolio"
        secondaryText="See our case studies"
      />
      <AdAnatomy />
      <ChannelTable />
      <WhyChooseClaims location={location} />
      <CampaignDeliverables />
      <Suspense fallback={null}>
        <LocationLinks
          serviceSlug="paid-advertising"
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
        heading="Ready to take your marketing to the next level?"
        description={`Tell us what you're advertising today — we'll tell you where the budget should go. The first conversation is free. Choose ${location}'s best company for paid advertising.`}
        primary={{ label: "Get a free quote", href: "/contact-us" }}
      />
    </>
  );
}
