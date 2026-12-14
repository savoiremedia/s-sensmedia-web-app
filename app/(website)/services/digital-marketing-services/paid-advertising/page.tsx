import type { Metadata } from "next";
import { openGraphPage, twitterPage } from "../../../_lib/meta";
import BusinessServiceHero from "@/app/(website)/_components/BusinesssServiceHero";
import CtaBand from "@/components/CtaBand";
import RelatedServices from "@/components/RelatedServices";
import AdAnatomy from "./_components/AdAnatomy";
import CampaignDeliverables from "./_components/CampaignDeliverables";
import ChannelTable from "./_components/ChannelTable";
import WhyChooseClaims from "./_components/WhyChooseClaims";

export const metadata: Metadata = {
  title: "Paid Advertising Company in Ambernath | Best Company in Ambernath",
  description:
    "S-Sense Media is the best paid advertising company in Ambernath - targeted advertising that earns real business growth, placed by research and analytics, not hope.",
  keywords: [
    "Paid Advertising best company in Ambernath",
    "paid advertising company in Ambernath",
    "best company in Ambernath",
  ],
  openGraph: openGraphPage({
    title: "Paid Advertising Company in Ambernath | Best Company in Ambernath",
    description:
      "S-Sense Media is the best paid advertising company in Ambernath - targeted advertising that earns real business growth, placed by research and analytics, not hope.",
    url: "/services/digital-marketing-services/paid-advertising",
  }),
  twitter: twitterPage({
    title: "Paid Advertising Company in Ambernath | Best Company in Ambernath",
    description:
      "S-Sense Media is the best paid advertising company in Ambernath - targeted advertising that earns real business growth, placed by research and analytics, not hope.",
  }),
};

export default function PaidAdvertising() {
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
          name: "Paid Advertising",
          item: "https://www.s-sensemedia.com/services/digital-marketing-services/paid-advertising",
        },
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
        description="Scale with the paid advertising best company in Ambernath - unlock targeted advertising and real business growth — campaigns placed by research and analytics, not hope."
        primaryLink="/contact-us"
        primaryText="Get a free quote"
        secondaryLink="/portfolio"
        secondaryText="See our case studies"
      />
      <AdAnatomy />
      <ChannelTable />
      <WhyChooseClaims />
      <CampaignDeliverables />
      <RelatedServices
        current="/services/digital-marketing-services/paid-advertising"
        group={{
          prefix: "/services/digital-marketing-services/",
          label: "Other digital marketing services",
        }}
      />
      <CtaBand
        heading="Ready to take your marketing to the next level?"
        description="Tell us what you're advertising today — we'll tell you where the budget should go. The first conversation is free. Choose Ambernath's best company for paid advertising."
        primary={{ label: "Get a free quote", href: "/contact-us" }}
      />
    </>
  );
}
