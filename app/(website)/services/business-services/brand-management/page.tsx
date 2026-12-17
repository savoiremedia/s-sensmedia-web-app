import type { Metadata } from "next";
import { openGraphPage, twitterPage } from "../../../_lib/meta";
import ServicePage from "./_components/ServicePage";

export const metadata: Metadata = {
  title: "Brand Management Company in Ambernath | Best Company in Ambernath",
  description:
    "S-Sense Media is the best brand management company in Ambernath - positioning, identity, content and campaigns that make you the obvious choice.",
  keywords: [
    "Brand Management best company in Ambernath",
    "brand management company in Ambernath",
    "best company in Ambernath",
  ],
  openGraph: openGraphPage({
    title: "Brand Management Company in Ambernath | Best Company in Ambernath",
    description:
      "S-Sense Media is the best brand management company in Ambernath - positioning, identity, content and campaigns that make you the obvious choice.",
    url: "/services/business-services/brand-management",
  }),
  twitter: twitterPage({
    title: "Brand Management Company in Ambernath | Best Company in Ambernath",
    description:
      "S-Sense Media is the best brand management company in Ambernath - positioning, identity, content and campaigns that make you the obvious choice.",
  }),
};

export default function BrandManagement() {
  return <ServicePage />;
}
