import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import RelatedServices from "@/components/RelatedServices";
import ServiceHero from "@/components/ServiceHero";
import PartnerBenefits from "./_components/PartnerBenefits";
import PositioningStatement from "./_components/PositioningStatement";
import WhyChooseMatrix from "./_components/WhyChooseMatrix";

export const metadata: Metadata = {
  title: "Brand Management - S-Sense Media",
  description:
    "Positioning, identity, content and campaigns - brand management that makes you the obvious choice in a crowded market.",
};

export default function BrandManagement() {
  return (
    <>
      <ServiceHero
        title="Brand management that makes you the obvious choice."
        description="A brand is more than a tagline and a logo - it's the reason people come back. We build, manage and grow brands end to end: positioning, identity, content and the campaigns that carry them."
        primary={{ label: "Get a free quote", href: "/contact-us" }}
        secondary={{
          label: "See our case studies",
          href: "/portfolio/case-studies",
        }}
      />
      <PositioningStatement />
      <PartnerBenefits />
      <WhyChooseMatrix />
      <RelatedServices current="/services/business-services/brand-management" />
      <CtaBand
        heading="Ready to build a brand people remember?"
        description="Tell us where the brand stands today - we'll tell you what we'd do about it. The first conversation is free."
        primary={{ label: "Get a free quote", href: "/contact-us" }}
      />
    </>
  );
}
