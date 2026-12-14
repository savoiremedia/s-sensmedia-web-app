import type { Metadata } from "next";
import { openGraphPage, twitterPage } from "../../../_lib/meta";
import BusinessServiceHero from "@/app/(website)/_components/BusinesssServiceHero";
import CtaBand from "@/components/CtaBand";
import RelatedServices from "@/components/RelatedServices";
import { CONSULTATION_CALENDLY_URL } from "@/lib/constant/consultant";
import BookingPanel from "./_components/BookingPanel";
import WhatYouGet from "./_components/WhatYouGet";
import WhyChooseChecklist from "./_components/WhyChooseChecklist";

export const metadata: Metadata = {
  title: "Business Consultant in Ambernath | Best Company in Ambernath",
  description:
    "S-Sense Media is the best business consultant company in Ambernath - data-driven strategy and creative that help you navigate the media landscape. Book a free 30-minute consultation.",
  keywords: [
    "Business Consultant best company in Ambernath",
    "business consultant in Ambernath",
    "best company in Ambernath",
  ],
  openGraph: openGraphPage({
    title: "Business Consultant in Ambernath | Best Company in Ambernath",
    description:
      "S-Sense Media is the best business consultant company in Ambernath - data-driven strategy and creative that help you navigate the media landscape. Book a free 30-minute consultation.",
    url: "/services/business-services/consultant",
  }),
  twitter: twitterPage({
    title: "Business Consultant in Ambernath | Best Company in Ambernath",
    description:
      "S-Sense Media is the best business consultant company in Ambernath - data-driven strategy and creative that help you navigate the media landscape. Book a free 30-minute consultation.",
  }),
};

export default function Consultant() {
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
          name: "Consultant",
          item: "https://www.s-sensemedia.com/services/business-services/consultant",
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What does a business consultant at S-Sense Media do?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We help you cut through the complexity of the fast-moving media landscape and unlock the full potential of your business. We combine data-driven strategy, creative and execution, covering media mix planning, channel allocation and budget split.",
          },
        },
        {
          "@type": "Question",
          name: "What does every consulting engagement include?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Every engagement has three pillars. First, a comprehensive consultation where we understand your business goals, target market and budget, then draw up a plan to hit them. Second, a multi-channel approach covering social media, digital advertising, content marketing and PR. Third, continuous support, with ongoing guidance after the first consultation.",
          },
        },
        {
          "@type": "Question",
          name: "How is S-Sense Media's consulting different from a typical agency report?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We do not hand you a long PDF and disappear. We work as an embedded growth team with a dedicated growth pod, weekly sprints, shared dashboards and a direct channel with senior strategists, so strategy turns into measurable results.",
          },
        },
        {
          "@type": "Question",
          name: "Can I talk to a consultant before committing?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. The first 30-minute conversation is free. There is no pitch deck, just questions about where your business is today and what we would do about it. You can book the call online, and no card is needed.",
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
        eyeBrow="Business strategy &amp; consulting"
        title="Navigate the evolving media landscape with confidence"
        description="Partner with the business consultant best company in Ambernath. Media moves quickly, and it's easy to feel lost in it. We help you cut through the complexity — and unlock the full potential of your business."
        primaryLink={CONSULTATION_CALENDLY_URL}
        primaryText="Book a 30-minute call"
        secondaryLink="/portfolio"
        secondaryText=" See our case studies"
      />
      <WhyChooseChecklist />
      <WhatYouGet />
      <BookingPanel />
      <RelatedServices current="/services/business-services/consultant" />
      <CtaBand
        heading="Ready to take your business to the next level?"
        description="Talk through the landscape with us - where you are today, and where the right strategy could take you. Your best company in Ambernath for business consulting is one call away."
        primary={{
          label: "Book a 30-minute call",
          href: CONSULTATION_CALENDLY_URL,
        }}
        secondary={{ label: "Send us a message", href: "/contact-us" }}
      />
    </>
  );
}
