import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import RelatedServices from "@/components/RelatedServices";
import ServiceHero from "@/components/ServiceHero";
import AuctionFormula from "./_components/AuctionFormula";
import SearchResults from "./_components/SearchResults";
import TargetingControls from "./_components/TargetingControls";
import WhatYouGet from "./_components/WhatYouGet";
import WhyChoose from "./_components/WhyChoose";

export const metadata: Metadata = {
  title: "Search Engine Marketing - S-Sense Media",
  description:
    "In today's digital world, visibility is crucial. We drive qualified traffic that converts - not just get you noticed - and lift your brand above the competition.",
};

export default function SearchEngineMarketing() {
  return (
    <>
      <ServiceHero
        title="Unlock the power of search - and the customers already looking for you."
        description="Visibility matters, but visibility alone doesn't pay for itself. We build search campaigns that bring qualified traffic to your site, then keep improving them until the numbers make sense."
        primary={{ label: "Get a free quote", href: "/contact-us" }}
        secondary={{
          label: "See our case studies",
          href: "/portfolio/case-studies",
        }}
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
        description="Tell us what you're spending today and what it's returning. We'll tell you honestly whether search is where that budget should stay. The first conversation is free."
        primary={{ label: "Get a free quote", href: "/contact-us" }}
      />
    </>
  );
}
