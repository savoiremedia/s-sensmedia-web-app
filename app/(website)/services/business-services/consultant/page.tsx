import type { Metadata } from "next";
import { openGraphPage, twitterPage } from "../../../_lib/meta";
import ServicePage from "./_components/ServicePage";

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
  return <ServicePage />;
}
