import type { Metadata } from "next";
import { openGraphPage, twitterPage } from "../../../_lib/meta";
import ServicePage from "./_components/ServicePage";

export const metadata: Metadata = {
  title:
    "Search Engine Marketing Company in Ambernath | Best Company in Ambernath",
  description:
    "S-Sense Media is the best search engine marketing company in Ambernath - we drive qualified traffic that converts and lift your brand above the competition.",
  keywords: [
    "Search Engine Marketing best company in Ambernath",
    "search engine marketing company in Ambernath",
    "best company in Ambernath",
  ],
  openGraph: openGraphPage({
    title:
      "Search Engine Marketing Company in Ambernath | Best Company in Ambernath",
    description:
      "S-Sense Media is the best search engine marketing company in Ambernath - we drive qualified traffic that converts and lift your brand above the competition.",
    url: "/services/web-services/search-engine-marketing",
  }),
  twitter: twitterPage({
    title:
      "Search Engine Marketing Company in Ambernath | Best Company in Ambernath",
    description:
      "S-Sense Media is the best search engine marketing company in Ambernath - we drive qualified traffic that converts and lift your brand above the competition.",
  }),
};

export default function SearchEngineMarketing() {
  return <ServicePage />;
}
