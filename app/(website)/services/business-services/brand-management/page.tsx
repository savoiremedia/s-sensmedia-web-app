import type { Metadata } from "next";
import { openGraphPage, twitterPage } from "../../../_lib/meta";
import BusinessServiceHero from "@/app/(website)/_components/BusinesssServiceHero";
import CtaBand from "@/components/CtaBand";
import RelatedServices from "@/components/RelatedServices";
import PartnerBenefits from "./_components/PartnerBenefits";
import PositioningStatement from "./_components/PositioningStatement";
import WhyChooseMatrix from "./_components/WhyChooseMatrix";

export const metadata: Metadata = {
  title: "Brand Management Company in Ambernath | Best Company in Ambernath",
  description:
    "S-Sense Media is the best brand management company in Ambernath - positioning, identity, content and campaigns that make you the obvious choice.",
  keywords: [
    "Brand Management best company in Ambernath",
    "brand management company in Ambernath",
    "best company in Ambernath",
  ],
  openGraph: openGraphPage({
    title: "Brand Management Company in Ambernath | Best Company in Ambernath",
    description:
      "S-Sense Media is the best brand management company in Ambernath - positioning, identity, content and campaigns that make you the obvious choice.",
    url: "/services/business-services/brand-management",
  }),
  twitter: twitterPage({
    title: "Brand Management Company in Ambernath | Best Company in Ambernath",
    description:
      "S-Sense Media is the best brand management company in Ambernath - positioning, identity, content and campaigns that make you the obvious choice.",
  }),
};

export default function BrandManagement() {
  return (
    <>
      <BusinessServiceHero
        eyeBrow="Brand strategy &amp; identity"
        title="Brand management that makes you the obvious choice"
        description="Looking for the brand management best company in Ambernath? A brand is more than a tagline and a logo - it's the reason people come back. We build, manage and grow brands end to end: positioning, identity, content and the campaigns that carry them."
        primaryLink="/contact-us"
        primaryText="Get a free quote"
        secondaryLink="/portfolio"
        secondaryText=" See our case studies"
      />
      <PositioningStatement />
      <PartnerBenefits />
      <WhyChooseMatrix />
      <RelatedServices current="/services/business-services/brand-management" />
      <CtaBand
        heading="Ready to build a brand people remember?"
        description="Tell us where the brand stands today - we'll tell you what we'd do about it. The first conversation is free. Partner with Ambernath's best company for brand management."
        primary={{ label: "Get a free quote", href: "/contact-us" }}
      />
    </>
  );
}
