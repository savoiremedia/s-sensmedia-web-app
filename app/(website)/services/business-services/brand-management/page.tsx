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
          name: "Brand Management",
          item: "https://www.s-sensemedia.com/services/business-services/brand-management",
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What does brand management include?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Brand management covers the full journey of a brand: positioning, identity, content and the campaigns that carry them. S-Sense Media builds, manages and grows brands end to end.",
          },
        },
        {
          "@type": "Question",
          name: "Where does S-Sense Media start when building a brand?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We start with positioning. In-depth research on market trends and customer behaviour shapes a clear position your competitors cannot copy. Messaging, identity and every campaign then build on it.",
          },
        },
        {
          "@type": "Question",
          name: "How can brand management help my business?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It gives you a consistent look and voice across your website, social media and every customer touchpoint. It also builds brand equity, creates loyal customers who return and recommend you, and keeps you out of the price war with creative positioning. As markets change, the brand stays current without losing what makes it recognisable.",
          },
        },
        {
          "@type": "Question",
          name: "Why choose S-Sense Media for brand management in Ambernath?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We bring sector experience across industries, strategies tailored to your business goals and one plan across online and offline. We use real-time analytics on every brand campaign and keep communication open at every stage. The first conversation is free.",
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
