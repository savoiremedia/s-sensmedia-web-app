import type { Metadata } from "next";
import { openGraphPage, twitterPage } from "../../../_lib/meta";
import BusinessServiceHero from "@/app/(website)/_components/BusinesssServiceHero";
import CtaBand from "@/components/CtaBand";
import RelatedServices from "@/components/RelatedServices";
import AuctionFormula from "./_components/AuctionFormula";
import SearchResults from "./_components/SearchResults";
import TargetingControls from "./_components/TargetingControls";
import WhatYouGet from "./_components/WhatYouGet";
import WhyChoose from "./_components/WhyChoose";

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
  return (
    <>
      <BusinessServiceHero
        title="Unlock the power of search - and the customers already looking for you."
        description="Partner with the search engine marketing best company in Ambernath - visibility matters, but visibility alone doesn't pay for itself. We build search campaigns that bring qualified traffic to your site, then keep improving them until the numbers make sense."
        primaryText="Get a free quote"
        primaryLink="/contact-us"
        secondaryText="See our case studies"
        secondaryLink="/portfolio/"
      />
      <SearchResults />
      <AuctionFormula />
      <TargetingControls />
      <WhyChoose />
      <WhatYouGet />
      <RelatedServices
        current="/services/web-services/search-engine-marketing"
        group={{
          prefix: "/services/web-services/",
          label: "Other web services",
        }}
      />
      <CtaBand
        heading="Ready to take control of your search presence?"
        description="Tell us what you're spending today and what it's returning. We'll tell you honestly whether search is where that budget should stay. The first conversation is free. Choose Ambernath's best company for search engine marketing."
        primary={{ label: "Get a free quote", href: "/contact-us" }}
      />
    </>
  );
}
