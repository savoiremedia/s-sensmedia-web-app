import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import RelatedServices from "@/components/RelatedServices";
import ServiceHero from "@/components/ServiceHero";
import DeliverablesPoster from "./_components/DeliverablesPoster";
import FormatSpecimen from "./_components/FormatSpecimen";
import WhyChoosePane from "./_components/WhyChoosePane";

export const metadata: Metadata = {
  title: "Graphic Designing & Video Editing - S-Sense Media",
  description:
    "Logos, brochures, social graphics, website banners and polished video edits - design and video under one roof.",
};

export default function GraphicDesigningAndVideoEditing() {
  return (
    <>
      <ServiceHero
        title="Your one-stop shop for captivating visuals."
        description="Elevate your brand and captivate your audience with graphic design and video editing that people actually stop for - from first logo to final cut."
        primary={{ label: "Get a free quote", href: "/contact-us" }}
        secondary={{
          label: "See our case studies",
          href: "/portfolio/case-studies",
        }}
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
