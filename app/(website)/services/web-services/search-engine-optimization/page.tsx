import type { Metadata } from "next";
import { openGraphPage, twitterPage } from "../../../_lib/meta";
import BusinessServiceHero from "@/app/(website)/_components/BusinesssServiceHero";
import CtaBand from "@/components/CtaBand";
import RelatedServices from "@/components/RelatedServices";
import BeyondBasics from "./_components/BeyondBasics";
import PaidVsOrganic from "./_components/PaidVsOrganic";
import RankClimb from "./_components/RankClimb";
import SearchResults from "./_components/SearchResults";
import ServiceGroups from "./_components/ServiceGroups";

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
  return (
    <>
      <BusinessServiceHero
        title="Having a website is no longer enough. It has to be found."
        description="Grow with the search engine optimization best company in Ambernath. Your site must reach the people who need it, at the proper time. That's the whole job of SEO, and it's what we do - technical fixes, content worth reading, and the authority that puts you at the top and keeps you there."
        primaryText="Get a free quote"
        primaryLink="/contact-us"
        secondaryText="See our case studies"
        secondaryLink="/portfolio/"
      />
      <SearchResults />
      <RankClimb />
      <ServiceGroups />
      <PaidVsOrganic />
      <BeyondBasics />
      <RelatedServices
        current="/services/web-services/search-engine-optimization"
        group={{
          prefix: "/services/web-services/",
          label: "Other web services",
        }}
      />
      <CtaBand
        heading="Want to know where you actually rank?"
        description="We'll look at your site and tell you what's holding it back - honestly, and whether or not you hire us. The first conversation is free. Partner with Ambernath's best company for search engine optimization."
        primary={{ label: "Get a free quote", href: "/contact-us" }}
      />
    </>
  );
}
