import BusinessServiceHero from "@/app/(website)/_components/BusinesssServiceHero";
import AuctionFormula, {
  type AuctionFormulaData,
} from "@/app/(website)/services/web-services/search-engine-marketing/_components/AuctionFormula";
import SearchResults, {
  type SearchResultsData,
} from "@/app/(website)/services/web-services/search-engine-marketing/_components/SearchResults";
import TargetingControls, {
  type TargetingControlsData,
} from "@/app/(website)/services/web-services/search-engine-marketing/_components/TargetingControls";
import WhatYouGet, {
  type WhatYouGetData,
} from "@/app/(website)/services/web-services/search-engine-marketing/_components/WhatYouGet";
import WhyChoose, {
  type WhyChooseData,
} from "@/app/(website)/services/web-services/search-engine-marketing/_components/WhyChoose";
import CtaBand from "@/components/CtaBand";
import RelatedServices from "@/components/RelatedServices";
import { absoluteSiteUrl, servicePagePath } from "../metadata";
import type {
  ServiceDefinition,
  ServicePageContent,
  ServiceRenderContext,
} from "../types";

type SemSections = {
  searchResults?: SearchResultsData;
  auctionFormula?: AuctionFormulaData;
  targetingControls?: TargetingControlsData;
  whyChoose?: WhyChooseData;
  whatYouGet?: WhatYouGetData;
};

const DEFAULT_SEO = {
  title:
    "Search Engine Marketing Company in Ambernath | Best Company in Ambernath",
  description:
    "S-Sense Media is the best search engine marketing company in Ambernath - we drive qualified traffic that converts and lift your brand above the competition.",
  keywords: [
    "Search Engine Marketing best company in Ambernath",
    "search engine marketing company in Ambernath",
    "best company in Ambernath",
  ],
};

const DEFAULT_HERO = {
  title:
    "Unlock the power of search - and the customers already looking for you.",
  description:
    "Partner with the search engine marketing best company in Ambernath - visibility matters, but visibility alone doesn't pay for itself. We build search campaigns that bring qualified traffic to your site, then keep improving them until the numbers make sense.",
};

const DEFAULT_CTA = {
  heading: "Ready to take control of your search presence?",
  description:
    "Tell us what you're spending today and what it's returning. We'll tell you honestly whether search is where that budget should stay. The first conversation is free. Choose Ambernath's best company for search engine marketing.",
};

const DEFAULT_FAQS = [
  {
    question:
      "How can search engine marketing help a new business compete with established brands?",
    answer:
      "SEM helps new businesses gain search visibility through targeted paid campaigns, allowing them to reach potential customers without waiting for organic rankings to improve.",
  },
  {
    question:
      "What factors determine the cost of a search engine marketing campaign?",
    answer:
      "Campaign costs depend on keyword competition, industry, audience targeting, bidding strategy, advertising platform, and allocated budget.",
  },
  {
    question:
      "How can businesses identify whether their search ads are attracting the right audience?",
    answer:
      "Businesses can analyse search terms, click-through rates, conversion data, lead quality, and audience behaviour to evaluate campaign relevance.",
  },
  {
    question:
      "Can search engine marketing target customers based on their location and search intent?",
    answer:
      "Yes, SEM allows businesses to target specific locations, relevant search queries, and audience segments to reach potential customers with stronger purchase intent.",
  },
];

function buildJsonLd(content: ServicePageContent, ctx: ServiceRenderContext) {
  const path = servicePagePath(semDefinition, ctx);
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
      name: "Search Engine Marketing",
      item: absoluteSiteUrl(semDefinition.baseHref),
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

export const semDefinition: ServiceDefinition = {
  key: "web-services/search-engine-marketing",
  category: "web-services",
  serviceSlug: "search-engine-marketing",
  label: "Search Engine Marketing",
  groupLabel: "Web services",
  baseHref: "/services/web-services/search-engine-marketing",
  defaults: () => ({
    seo: { ...DEFAULT_SEO, keywords: [...DEFAULT_SEO.keywords] },
    hero: { ...DEFAULT_HERO },
    cta: { ...DEFAULT_CTA },
    faqs: DEFAULT_FAQS.map((faq) => ({ ...faq })),
    sections: {},
  }),
  render: (content, ctx) => {
    const s = content.sections as Partial<SemSections>;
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
        <AuctionFormula data={s.auctionFormula} />
        <TargetingControls data={s.targetingControls} />
        <WhyChoose data={s.whyChoose} />
        <WhatYouGet data={s.whatYouGet} />
        <RelatedServices
          current={semDefinition.baseHref}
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
