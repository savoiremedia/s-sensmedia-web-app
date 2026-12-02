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
          name: "E-commerce Marketing",
          item: "https://www.s-sensemedia.com/services/digital-marketing-services/ecommerce-marketing",
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is eCommerce marketing?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "eCommerce marketing involves promoting online stores through SEO, paid advertising, social media, and other digital strategies to increase traffic and sales.",
          },
        },
        {
          "@type": "Question",
          name: "What eCommerce marketing services does S-Sense Media offer?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "S-Sense Media offers eCommerce SEO, social media marketing, Google Ads, product promotion, and conversion-focused marketing strategies.",
          },
        },
        {
          "@type": "Question",
          name: "How can eCommerce marketing increase online sales?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It helps attract potential customers, improve product visibility, drive targeted traffic, and encourage more purchases.",
          },
        },
        {
          "@type": "Question",
          name: "Why choose S-Sense Media for eCommerce marketing services?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "S-Sense Media combines digital marketing strategies to improve online store visibility, reach relevant customers, and support business growth.",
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
