import BusinessServiceHero from "@/app/(website)/_components/BusinesssServiceHero";
import BeyondBasics, {
  type BeyondBasicsData,
} from "@/app/(website)/services/web-services/search-engine-optimization/_components/BeyondBasics";
import PaidVsOrganic, {
  type PaidVsOrganicData,
} from "@/app/(website)/services/web-services/search-engine-optimization/_components/PaidVsOrganic";
import RankClimb, {
  type RankClimbData,
} from "@/app/(website)/services/web-services/search-engine-optimization/_components/RankClimb";
import SearchResults, {
  type SearchResultsData,
} from "@/app/(website)/services/web-services/search-engine-optimization/_components/SearchResults";
import ServiceGroups, {
  type ServiceGroupsData,
} from "@/app/(website)/services/web-services/search-engine-optimization/_components/ServiceGroups";
import CtaBand from "@/components/CtaBand";
import RelatedServices from "@/components/RelatedServices";
import { absoluteSiteUrl, servicePagePath } from "../metadata";
import type {
  ServiceDefinition,
  ServicePageContent,
  ServiceRenderContext,
} from "../types";

type SeoSections = {
  searchResults?: SearchResultsData;
  rankClimb?: RankClimbData;
  serviceGroups?: ServiceGroupsData;
  paidVsOrganic?: PaidVsOrganicData;
  beyondBasics?: BeyondBasicsData;
};

const DEFAULT_SEO = {
  title:
    "Search Engine Optimization Company in Ambernath | Best Company in Ambernath",
  description:
    "S-Sense Media is the best search engine optimization company in Ambernath - we get you found by the people who need to know, with technical fixes, content and authority that compound.",
  keywords: [
    "Search Engine Optimization best company in Ambernath",
    "search engine optimization company in Ambernath",
    "best company in Ambernath",
  ],
};

const DEFAULT_HERO = {
  title: "Having a website is no longer enough. It has to be found.",
  description:
    "Grow with the search engine optimization best company in Ambernath. Your site must reach the people who need it, at the proper time. That's the whole job of SEO, and it's what we do - technical fixes, content worth reading, and the authority that puts you at the top and keeps you there.",
};

const DEFAULT_CTA = {
  heading: "Want to know where you actually rank?",
  description:
    "We'll look at your site and tell you what's holding it back - honestly, and whether or not you hire us. The first conversation is free. Partner with Ambernath's best company for search engine optimization.",
};

const DEFAULT_FAQS = [
  {
    question:
      "Why is a website not ranking on Google despite having regularly published content?",
    answer:
      "Poor keyword targeting, technical SEO issues, weak internal linking, search intent mismatch, and limited website authority can affect rankings despite consistent publishing.",
  },
  {
    question:
      "How can a business recover its organic traffic after a sudden drop in Google rankings?",
    answer:
      "Recovery starts with analysing Google Search Console data, checking technical errors, reviewing recent algorithm updates, and identifying changes in content or backlinks.",
  },
  {
    question: "Does changing website URLs affect existing SEO rankings?",
    answer:
      "Yes, URL changes can affect rankings if not handled properly. Relevant 301 redirects, updated internal links, canonical tags, and sitemap updates help preserve SEO value.",
  },
  {
    question:
      "How does S-Sense Media identify keywords that can bring potential customers rather than just website traffic?",
    answer:
      "Keyword research considers search intent, relevance to business services, competition, and conversion potential to target searches more likely to generate enquiries.",
  },
];

function buildJsonLd(content: ServicePageContent, ctx: ServiceRenderContext) {
  const path = servicePagePath(seoDefinition, ctx);
  const crumbs = [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: absoluteSiteUrl("/"),
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Search Engine Optimization",
      item: absoluteSiteUrl(seoDefinition.baseHref),
    },
  ];
  if (ctx.location) {
    crumbs.push({
      "@type": "ListItem",
      position: 3,
      name: ctx.location.name,
      item: absoluteSiteUrl(path),
    });
  }
  return [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: crumbs,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: content.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ];
}

export const seoDefinition: ServiceDefinition = {
  key: "web-services/search-engine-optimization",
  category: "web-services",
  serviceSlug: "search-engine-optimization",
  label: "Search Engine Optimization",
  groupLabel: "Web services",
  baseHref: "/services/web-services/search-engine-optimization",
  defaults: () => ({
    seo: { ...DEFAULT_SEO, keywords: [...DEFAULT_SEO.keywords] },
    hero: { ...DEFAULT_HERO },
    cta: { ...DEFAULT_CTA },
    faqs: DEFAULT_FAQS.map((faq) => ({ ...faq })),
    sections: {},
  }),
  render: (content, ctx) => {
    const s = content.sections as Partial<SeoSections>;
    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(buildJsonLd(content, ctx)).replace(
              /</g,
              "\\u003c",
            ),
          }}
        />
        <BusinessServiceHero
          title={content.hero.title}
          description={content.hero.description}
          primaryText="Get a free quote"
          primaryLink="/contact-us"
          secondaryText="See our case studies"
          secondaryLink="/portfolio/"
        />
        <SearchResults data={s.searchResults} />
        <RankClimb data={s.rankClimb} />
        <ServiceGroups data={s.serviceGroups} />
        <PaidVsOrganic data={s.paidVsOrganic} />
        <BeyondBasics data={s.beyondBasics} />
        <RelatedServices
          current={seoDefinition.baseHref}
          group={{
            prefix: "/services/web-services/",
            label: "Other web services",
          }}
        />
        <CtaBand
          heading={content.cta.heading}
          description={content.cta.description}
          primary={{ label: "Get a free quote", href: "/contact-us" }}
        />
      </>
    );
  },
};
