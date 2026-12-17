import type { Metadata } from "next";
import { openGraphPage, twitterPage } from "../../../_lib/meta";
import ServicePage from "./_components/ServicePage";

export const metadata: Metadata = {
  title:
    "Search Engine Optimization Company in Ambernath | Best Company in Ambernath",
  description:
    "S-Sense Media is the best search engine optimization company in Ambernath - we get you found by the people who need to know, with technical fixes, content and authority that compound.",
  keywords: [
    "Search Engine Optimization best company in Ambernath",
    "search engine optimization company in Ambernath",
    "best company in Ambernath",
  ],
  openGraph: openGraphPage({
    title:
      "Search Engine Optimization Company in Ambernath | Best Company in Ambernath",
    description:
      "S-Sense Media is the best search engine optimization company in Ambernath - we get you found by the people who need to know, with technical fixes, content and authority that compound.",
    url: "/services/web-services/search-engine-optimization",
  }),
  twitter: twitterPage({
    title:
      "Search Engine Optimization Company in Ambernath | Best Company in Ambernath",
    description:
      "S-Sense Media is the best search engine optimization company in Ambernath - we get you found by the people who need to know, with technical fixes, content and authority that compound.",
  }),
};

export default function SearchEngineOptimization() {
  return <ServicePage />;
}
