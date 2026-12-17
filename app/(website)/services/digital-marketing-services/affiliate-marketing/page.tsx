import type { Metadata } from "next";
import { openGraphPage, twitterPage } from "../../../_lib/meta";
import ServicePage from "./_components/ServicePage";

export const metadata: Metadata = {
  title: "Affiliate Marketing Company in Ambernath | Best Company in Ambernath",
  description:
    "S-Sense Media is the best affiliate marketing company in Ambernath - become an affiliate partner with competitive commissions, real-time tracking and support.",
  keywords: [
    "Affiliate Marketing best company in Ambernath",
    "affiliate marketing company in Ambernath",
    "best company in Ambernath",
  ],
  openGraph: openGraphPage({
    title:
      "Affiliate Marketing Company in Ambernath | Best Company in Ambernath",
    description:
      "S-Sense Media is the best affiliate marketing company in Ambernath - become an affiliate partner with competitive commissions, real-time tracking and support.",
    url: "/services/digital-marketing-services/affiliate-marketing",
  }),
  twitter: twitterPage({
    title:
      "Affiliate Marketing Company in Ambernath | Best Company in Ambernath",
    description:
      "S-Sense Media is the best affiliate marketing company in Ambernath - become an affiliate partner with competitive commissions, real-time tracking and support.",
  }),
};

export default function AffiliateMarketing() {
  return <ServicePage />;
}
