import type { Metadata } from "next";
import { openGraphPage, twitterPage } from "../../../_lib/meta";
import BusinessServiceHero from "@/app/(website)/_components/BusinesssServiceHero";
import CtaBand from "@/components/CtaBand";
import RelatedServices from "@/components/RelatedServices";
import ProgrammeIntro from "./_components/ProgrammeIntro";
import ProgrammeLedger from "./_components/ProgrammeLedger";
import ReferralPanel from "./_components/ReferralPanel";
import WhyAffiliate from "./_components/WhyAffiliate";

export const metadata: Metadata = {
  title: "Affiliate Marketing Company in Ambernath | Best Company in Ambernath",
  description:
    "S-Sense Media is the best affiliate marketing company in Ambernath - become an affiliate partner with competitive commissions, real-time tracking and support.",
  keywords: [
    "Affiliate Marketing best company in Ambernath",
    "affiliate marketing company in Ambernath",
    "best company in Ambernath",
  ],
  openGraph: openGraphPage({
    title: "Affiliate Marketing Company in Ambernath | Best Company in Ambernath",
    description:
      "S-Sense Media is the best affiliate marketing company in Ambernath - become an affiliate partner with competitive commissions, real-time tracking and support.",
    url: "/services/digital-marketing-services/affiliate-marketing",
  }),
  twitter: twitterPage({
    title: "Affiliate Marketing Company in Ambernath | Best Company in Ambernath",
    description:
      "S-Sense Media is the best affiliate marketing company in Ambernath - become an affiliate partner with competitive commissions, real-time tracking and support.",
  }),
};

export default function AffiliateMarketing() {
  return (
    <>
      <BusinessServiceHero
        eyeBrow="Affiliate marketing"
        title="Extra earning potential: become an affiliate partner."
        description="Partner with the affiliate marketing best company in Ambernath - unlock a world of revenue opportunities - whether you're a seasoned marketer or just starting, we equip you with the tools and support to maximize your earning"
        primaryLink="/contact-us"
        primaryText="Become an affiliate"
        secondaryLink="/portfolio"
        secondaryText="See our case studies"
      />
      <ProgrammeIntro />
      <ReferralPanel />
      <ProgrammeLedger />
      <WhyAffiliate />
      <RelatedServices
        current="/services/digital-marketing-services/affiliate-marketing"
        group={{
          prefix: "/services/digital-marketing-services/",
          label: "Other digital marketing services",
        }}
      />
      <CtaBand
        heading="Join the affiliate programme today."
        description="Tell us where your audience is - we'll tell you what the programme could pay. The first conversation is free. Join Ambernath's best company for affiliate marketing."
        primary={{ label: "Become an affiliate", href: "/contact-us" }}
      />
    </>
  );
}
