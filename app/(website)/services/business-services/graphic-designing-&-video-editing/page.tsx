import type { Metadata } from "next";
import { openGraphPage, twitterPage } from "../../../_lib/meta";
import ServicePage from "./_components/ServicePage";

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
  return <ServicePage />;
}
