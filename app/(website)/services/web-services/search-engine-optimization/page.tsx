import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import RelatedServices from "@/components/RelatedServices";
import ServiceHero from "@/components/ServiceHero";
import BeyondBasics from "./_components/BeyondBasics";
import PaidVsOrganic from "./_components/PaidVsOrganic";
import RankClimb from "./_components/RankClimb";
import SearchResults from "./_components/SearchResults";
import ServiceGroups from "./_components/ServiceGroups";
import BusinessServiceHero from "@/app/(website)/_components/BusinesssServiceHero";

export const metadata: Metadata = {
  title: "Search Engine Optimisation - S-Sense Media",
  description:
    "Having a website alone isn't enough. We get you found by the people who need to know, at the proper time - with technical fixes, content and authority that compound.",
};

export default function SearchEngineOptimization() {
  return (
    <>
      <BusinessServiceHero
        title="Having a website is no longer enough. It has to be found."
        description="Your site must reach the people who need it, at the proper time. That's the whole job of SEO, and it's what we do - technical fixes, content worth reading, and the authority that puts you at the top and keeps you there."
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
        description="We'll look at your site and tell you what's holding it back - honestly, and whether or not you hire us. The first conversation is free."
        primary={{ label: "Get a free quote", href: "/contact-us" }}
      />
    </>
  );
}
