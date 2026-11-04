import type { Metadata } from "next";
import CrossedRibbons from "@/components/CrossedRibbons";
import CtaBand from "@/components/CtaBand";
import RelatedServices from "@/components/RelatedServices";
import ServiceHero from "@/components/ServiceHero";
import { HASHTAG_RIBBON } from "@/lib/constant/social-media-marketing";
import DifferentiatorSheet from "./_components/DifferentiatorSheet";
import FeedList from "./_components/FeedList";
import ServicesAccordion from "./_components/ServicesAccordion";
import BusinessServiceHero from "@/app/(website)/_components/BusinesssServiceHero";

export const metadata: Metadata = {
  title: "Social Media Marketing - S-Sense Media",
  description:
    "A strategically planned social presence - expanding your voice, starting daily conversations and turning followers into brand evangelists.",
};

export default function SocialMediaMarketing() {
  return (
    <>
      <BusinessServiceHero
        title="Ignite your business into a brand with social media."
        description="A strategically planned presence that expands your voice, starts daily conversations and turns followers into brand evangelists."
        primaryText="Get a free audit"
        primaryLink="/contact-us"
        secondaryText=" See our case studies"
        secondaryLink="/portfolio/"
      />
      <FeedList />
      <CrossedRibbons words={HASHTAG_RIBBON} className="border-t" />
      <DifferentiatorSheet />
      <ServicesAccordion />
      <RelatedServices
        current="/services/digital-marketing-services/social-media-marketing"
        group={{
          prefix: "/services/digital-marketing-services/",
          label: "Other digital marketing services",
        }}
      />
      <CtaBand
        heading="Ready to turn followers into fans?"
        description="Tell us where your presence stands today - we'll tell you what we'd do about it. The first conversation is free."
        primary={{ label: "Get a free audit", href: "/contact-us" }}
      />
    </>
  );
}
