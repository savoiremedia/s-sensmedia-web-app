import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import RelatedServices from "@/components/RelatedServices";
import BusinessServiceHero from "@/app/(website)/_components/BusinesssServiceHero";
import ProgrammeIntro from "./_components/ProgrammeIntro";
import ProgrammeLedger from "./_components/ProgrammeLedger";
import ReferralPanel from "./_components/ReferralPanel";
import WhyAffiliate from "./_components/WhyAffiliate";

export const metadata: Metadata = {
  title: "Affiliate Marketing - S-Sense Media",
  description:
    "Become an S-Sense Media affiliate partner - competitive commissions, real-time tracking and support to maximize your earning potential.",
};

export default function AffiliateMarketing() {
  return (
    <>
      <BusinessServiceHero
        eyeBrow="Affiliate marketing"
        title="Extra earning potential: become an affiliate partner."
        description="Unlock a world of revenue opportunities - whether you're a seasoned marketer or just starting, we equip you with the tools and support to maximize your earning"
        primaryLink="/contact-us"
        primaryText="Become an affiliate"
        secondaryLink="/portfolio"
        secondaryText="See our case studies"
      />
      <ReferralPanel />
      <ProgrammeIntro />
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
        description="Tell us where your audience is - we'll tell you what the programme could pay. The first conversation is free."
        primary={{ label: "Become an affiliate", href: "/contact-us" }}
      />
    </>
  );
}
