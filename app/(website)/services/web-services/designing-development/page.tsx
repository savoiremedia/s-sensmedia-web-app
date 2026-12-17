import type { Metadata } from "next";
import { openGraphPage, twitterPage } from "../../../_lib/meta";
import ServicePage from "./_components/ServicePage";

export const metadata: Metadata = {
  title:
    "Website Designing & Development Company in Ambernath | Best Company in Ambernath",
  description:
    "S-Sense Media is the best website designing & development company in Ambernath - a functional, attractive website that lifts your brand, captivates your audience and produces results.",
  keywords: [
    "Website Designing & Development best company in Ambernath",
    "website designing company in Ambernath",
    "best company in Ambernath",
  ],
  openGraph: openGraphPage({
    title:
      "Website Designing & Development Company in Ambernath | Best Company in Ambernath",
    description:
      "S-Sense Media is the best website designing & development company in Ambernath - a functional, attractive website that lifts your brand, captivates your audience and produces results.",
    url: "/services/web-services/designing-development",
  }),
  twitter: twitterPage({
    title:
      "Website Designing & Development Company in Ambernath | Best Company in Ambernath",
    description:
      "S-Sense Media is the best website designing & development company in Ambernath - a functional, attractive website that lifts your brand, captivates your audience and produces results.",
  }),
};

export default function DesigningDevelopment() {
  return <ServicePage />;
}
