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
          name: "Search Engine Optimization",
          item: "https://www.s-sensemedia.com/services/web-services/search-engine-optimization",
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Why is a website not ranking on Google despite having regularly published content?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Poor keyword targeting, technical SEO issues, weak internal linking, search intent mismatch, and limited website authority can affect rankings despite consistent publishing.",
          },
        },
        {
          "@type": "Question",
          name: "How can a business recover its organic traffic after a sudden drop in Google rankings?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Recovery starts with analysing Google Search Console data, checking technical errors, reviewing recent algorithm updates, and identifying changes in content or backlinks.",
          },
        },
        {
          "@type": "Question",
          name: "Does changing website URLs affect existing SEO rankings?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, URL changes can affect rankings if not handled properly. Relevant 301 redirects, updated internal links, canonical tags, and sitemap updates help preserve SEO value.",
          },
        },
        {
          "@type": "Question",
          name: "How does S-Sense Media identify keywords that can bring potential customers rather than just website traffic?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Keyword research considers search intent, relevance to business services, competition, and conversion potential to target searches more likely to generate enquiries.",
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
