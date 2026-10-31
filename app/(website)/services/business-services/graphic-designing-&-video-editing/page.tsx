import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import RelatedServices from "@/components/RelatedServices";
import DeliverablesPoster from "./_components/DeliverablesPoster";
import FormatSpecimen from "./_components/FormatSpecimen";
import WhyChoosePane from "./_components/WhyChoosePane";
import BusinessServiceHero from "@/app/(website)/_components/BusinesssServiceHero";

export const metadata: Metadata = {
  title: "Graphic Designing & Video Editing - S-Sense Media",
  description:
    "Logos, brochures, social graphics, website banners and polished video edits - design and video under one roof.",
};

export default function GraphicDesigningAndVideoEditing() {
  return (
    <>
      
      <BusinessServiceHero
        eyeBrow="Business strategy &amp; marketing"
        title="Your one-stop shop for captivating visuals."
        description="Elevate your brand and captivate your audience with graphic design and video editing that people actually stop for - from first logo to final cut."
        primaryLink="/contact-us"
        primaryText="Get a free quote"
        secondaryLink="/portfolio"
        secondaryText=" See our case studies"
      />
      <FormatSpecimen />
      <WhyChoosePane />
      <DeliverablesPoster />
      <RelatedServices current="/services/business-services/graphic-designing-&-video-editing" />
      <CtaBand
        heading="Ready to take your brand to the next level?"
        description="Tell us what needs designing or editing - we'll send a clear quote after a short call."
        primary={{ label: "Get a free quote", href: "/contact-us" }}
      />
    </>
  );
}
