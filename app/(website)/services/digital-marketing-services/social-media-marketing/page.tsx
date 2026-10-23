import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import RelatedServices from "@/components/RelatedServices";
import ServiceHero from "@/components/ServiceHero";
import DifferentiatorSheet from "./_components/DifferentiatorSheet";
import FeedList from "./_components/FeedList";
import ServicesAccordion from "./_components/ServicesAccordion";

export const metadata: Metadata = {
  title: "Social Media Marketing - S-Sense Media",
  description:
    "A strategically planned social presence - expanding your voice, starting daily conversations and turning followers into brand evangelists.",
};

export default function SocialMediaMarketing() {
  return (
    <>
      <ServiceHero
        title="Ignite your business into a brand with social media."
        description="A strategically planned presence that expands your voice, starts daily conversations and turns followers into brand evangelists."
        primary={{ label: "Get a free audit", href: "/contact-us" }}
        secondary={{
          label: "See our case studies",
          href: "/portfolio/case-studies",
        }}
      />
      <FeedList />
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
