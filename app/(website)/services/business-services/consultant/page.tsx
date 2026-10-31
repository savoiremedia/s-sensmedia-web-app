import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import RelatedServices from "@/components/RelatedServices";
import { CONSULTATION_CALENDLY_URL } from "@/lib/constant/consultant";
import BookingPanel from "./_components/BookingPanel";
import WhatYouGet from "./_components/WhatYouGet";
import WhyChooseChecklist from "./_components/WhyChooseChecklist";
import BusinessServiceHero from "@/app/(website)/_components/BusinesssServiceHero";

export const metadata: Metadata = {
  title: "Business Consultant - S-Sense Media",
  description:
    "Data-driven strategy and creative that help you navigate the evolving media landscape - book a free 30-minute consultation.",
};

export default function Consultant() {
  return (
    <>
      <BusinessServiceHero
        eyeBrow="Business strategy &amp; consulting"
        title="Navigate the evolving media landscape with confidence"
        description=" Media moves quickly, and it&apos;s easy to feel lost in it. We
              help you cut through the complexity — and unlock the full
              potential of your business."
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
        description="Talk through the landscape with us - where you are today, and where the right strategy could take you."
        primary={{
          label: "Book a 30-minute call",
          href: CONSULTATION_CALENDLY_URL,
        }}
        secondary={{ label: "Send us a message", href: "/contact-us" }}
      />
    </>
  );
}
