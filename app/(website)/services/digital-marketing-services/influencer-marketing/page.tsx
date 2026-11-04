import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import RelatedServices from "@/components/RelatedServices";
import BusinessServiceHero from "@/app/(website)/_components/BusinesssServiceHero";
import CollaborationSteps from "./_components/CollaborationSteps";
import MatchBand from "./_components/MatchBand";
import TheNetwork from "./_components/TheNetwork";
import WhatYouGet from "./_components/WhatYouGet";
import WhyChoose from "./_components/WhyChoose";

export const metadata: Metadata = {
  title: "Influencer Marketing - S-Sense Media",
  description:
    "Strategic influencer collaborations - the right creator for your brand and audience, briefed, produced and measured end to end.",
};

export default function InfluencerMarketing() {
  return (
    <>
      <BusinessServiceHero
        eyeBrow="Influencer marketing"
        title="Influencer marketing that reaches the right people."
        description="We act as matchmakers in the influencer sphere — selecting the ideal collaboration for your brand, audience and goals, then running it end to end."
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
        description="Tell us who you want to reach — we'll tell you who we'd put in front of them. The first conversation is free."
        primary={{ label: "Get a free trial", href: "/contact-us" }}
        secondary={{
          label: "See our case studies",
          href: "/portfolio",
        }}
      />
    </>
  );
}