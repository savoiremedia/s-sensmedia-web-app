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
    title:
      "Paid Advertising Company in Ambernath | Best Company in Ambernath",
    description:
      "S-Sense Media is the best paid advertising company in Ambernath - targeted advertising that earns real business growth, placed by research and analytics, not hope.",
    url: "/services/digital-marketing-services/paid-advertising",
  }),
  twitter: twitterPage({
    title:
      "Paid Advertising Company in Ambernath | Best Company in Ambernath",
    description:
      "S-Sense Media is the best paid advertising company in Ambernath - targeted advertising that earns real business growth, placed by research and analytics, not hope.",
  }),
};

export default function PaidAdvertising() {
  return (
    <>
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
