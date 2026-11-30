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
  return (
    <>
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
