import type { Metadata } from "next";
import { openGraphPage, twitterPage } from "../../../_lib/meta";
import ServicePage from "./_components/ServicePage";

export const metadata: Metadata = {
  title: "Paid Advertising Company in Ambernath | Best Company in Ambernath",
  description:
    "S-Sense Media is the best paid advertising company in Ambernath - targeted advertising that earns real business growth, placed by research and analytics, not hope.",
  keywords: [
    "Paid Advertising best company in Ambernath",
    "paid advertising company in Ambernath",
    "best company in Ambernath",
  ],
  openGraph: openGraphPage({
    title: "Paid Advertising Company in Ambernath | Best Company in Ambernath",
    description:
      "S-Sense Media is the best paid advertising company in Ambernath - targeted advertising that earns real business growth, placed by research and analytics, not hope.",
    url: "/services/digital-marketing-services/paid-advertising",
  }),
  twitter: twitterPage({
    title: "Paid Advertising Company in Ambernath | Best Company in Ambernath",
    description:
      "S-Sense Media is the best paid advertising company in Ambernath - targeted advertising that earns real business growth, placed by research and analytics, not hope.",
  }),
};

export default function PaidAdvertising() {
  return <ServicePage />;
}
