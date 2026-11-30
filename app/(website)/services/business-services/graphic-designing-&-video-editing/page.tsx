import type { Metadata } from "next";
import { openGraphPage, twitterPage } from "../../../_lib/meta";
import BusinessServiceHero from "@/app/(website)/_components/BusinesssServiceHero";
import CtaBand from "@/components/CtaBand";
import RelatedServices from "@/components/RelatedServices";
import DeliverablesPoster from "./_components/DeliverablesPoster";
import FormatSpecimen from "./_components/FormatSpecimen";
import WhyChoosePane from "./_components/WhyChoosePane";

export const metadata: Metadata = {
  title:
    "Graphic Designing & Video Editing Company in Ambernath | Best Company in Ambernath",
  description:
    "S-Sense Media is the best graphic designing & video editing company in Ambernath - logos, brochures, social graphics, website banners and polished video edits under one roof.",
  keywords: [
    "Graphic Designing & Video Editing best company in Ambernath",
    "graphic designing company in Ambernath",
    "best company in Ambernath",
  ],
  openGraph: openGraphPage({
    title:
      "Graphic Designing & Video Editing Company in Ambernath | Best Company in Ambernath",
    description:
      "S-Sense Media is the best graphic designing & video editing company in Ambernath - logos, brochures, social graphics, website banners and polished video edits under one roof.",
    url: "/services/business-services/graphic-designing-&-video-editing",
  }),
  twitter: twitterPage({
    title:
      "Graphic Designing & Video Editing Company in Ambernath | Best Company in Ambernath",
    description:
      "S-Sense Media is the best graphic designing & video editing company in Ambernath - logos, brochures, social graphics, website banners and polished video edits under one roof.",
  }),
};

export default function GraphicDesigningAndVideoEditing() {
  return (
    <>
      <BusinessServiceHero
        eyeBrow="Business strategy &amp; marketing"
        title="Your one-stop shop for captivating visuals."
        description="Trust the graphic designing & video editing best company in Ambernath - elevate your brand and captivate your audience with graphic design and video editing that people actually stop for - from first logo to final cut."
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
        description="Tell us what needs designing or editing - we'll send a clear quote after a short call. Choose Ambernath's best company for graphic designing & video editing."
        primary={{ label: "Get a free quote", href: "/contact-us" }}
      />
    </>
  );
}
