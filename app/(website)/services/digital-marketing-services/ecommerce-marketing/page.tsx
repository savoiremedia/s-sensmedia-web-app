import type { Metadata } from "next";
import { openGraphPage, twitterPage } from "../../../_lib/meta";
import BusinessServiceHero from "@/app/(website)/_components/BusinesssServiceHero";
import CtaBand from "@/components/CtaBand";
import RelatedServices from "@/components/RelatedServices";
import IntroStatement from "./_components/IntroStatement";
import StoreJourney from "./_components/StoreJourney";
import WhySelectLedger from "./_components/WhySelectLedger";

export const metadata: Metadata = {
  title:
    "E-commerce Marketing Company in Ambernath | Best Company in Ambernath",
  description:
    "S-Sense Media is the best e-commerce marketing company in Ambernath - increase online sales with campaigns built on data, not guesswork, from first click to repeat buyer.",
  keywords: [
    "E-commerce Marketing best company in Ambernath",
    "ecommerce marketing company in Ambernath",
    "best company in Ambernath",
  ],
  openGraph: openGraphPage({
    title:
      "E-commerce Marketing Company in Ambernath | Best Company in Ambernath",
    description:
      "S-Sense Media is the best e-commerce marketing company in Ambernath - increase online sales with campaigns built on data, not guesswork, from first click to repeat buyer.",
    url: "/services/digital-marketing-services/ecommerce-marketing",
  }),
  twitter: twitterPage({
    title:
      "E-commerce Marketing Company in Ambernath | Best Company in Ambernath",
    description:
      "S-Sense Media is the best e-commerce marketing company in Ambernath - increase online sales with campaigns built on data, not guesswork, from first click to repeat buyer.",
  }),
};

export default function EcommerceMarketing() {
  return (
    <>
      <BusinessServiceHero
        eyeBrow="E-commerce marketing"
        title="Unlock the power of e-commerce marketing."
        description="Grow with the e-commerce marketing best company in Ambernath - take control of the digital environment and increase your online sales - with campaigns built on data, not guesswork."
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
        description="Tell us where your store stands today - we'll tell you what we'd do about it. The first conversation is free. Partner with Ambernath's best company for e-commerce marketing."
        primary={{ label: "Get a free quote", href: "/contact-us" }}
      />
    </>
  );
}
