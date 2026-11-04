import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import RelatedServices from "@/components/RelatedServices";
import BusinessServiceHero from "@/app/(website)/_components/BusinesssServiceHero";
import IntroStatement from "./_components/IntroStatement";
import StoreJourney from "./_components/StoreJourney";
import WhySelectLedger from "./_components/WhySelectLedger";

export const metadata: Metadata = {
  title: "E-commerce Marketing - S-Sense Media",
  description:
    "Increase online sales with campaigns built on data, not guesswork - from first click to repeat buyer.",
};

export default function EcommerceMarketing() {
  return (
    <>
      <BusinessServiceHero
        eyeBrow="E-commerce marketing"
        title="Unlock the power of e-commerce marketing."
        description="Take control of the digital environment and increase your online sales - with campaigns built on data, not guesswork."
        primaryLink="/contact-us"
        primaryText="Get a free quote"
        secondaryLink="/portfolio"
        secondaryText="See our case studies"
      />
      <IntroStatement />
      <StoreJourney />
      <WhySelectLedger />
      <RelatedServices
        current="/services/digital-marketing-services/ecommerce-marketing"
        group={{
          prefix: "/services/digital-marketing-services/",
          label: "Other digital marketing services",
        }}
      />
      <CtaBand
        heading="Ready to advance your e-commerce business?"
        description="Tell us where your store stands today - we'll tell you what we'd do about it. The first conversation is free."
        primary={{ label: "Get a free quote", href: "/contact-us" }}
      />
    </>
  );
}