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
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.s-sensemedia.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Search Engine Marketing",
          item: "https://www.s-sensemedia.com/services/web-services/search-engine-marketing",
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "How can search engine marketing help a new business compete with established brands?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "SEM helps new businesses gain search visibility through targeted paid campaigns, allowing them to reach potential customers without waiting for organic rankings to improve.",
          },
        },
        {
          "@type": "Question",
          name: "What factors determine the cost of a search engine marketing campaign?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Campaign costs depend on keyword competition, industry, audience targeting, bidding strategy, advertising platform, and allocated budget.",
          },
        },
        {
          "@type": "Question",
          name: "How can businesses identify whether their search ads are attracting the right audience?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Businesses can analyse search terms, click-through rates, conversion data, lead quality, and audience behaviour to evaluate campaign relevance.",
          },
        },
        {
          "@type": "Question",
          name: "Can search engine marketing target customers based on their location and search intent?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, SEM allows businesses to target specific locations, relevant search queries, and audience segments to reach potential customers with stronger purchase intent.",
          },
        },
      ],
    },
  ];
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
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
