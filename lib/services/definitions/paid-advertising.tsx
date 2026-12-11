import BusinessServiceHero from "@/app/(website)/_components/BusinesssServiceHero";
import AdAnatomy, {
  type AdAnatomyData,
} from "@/app/(website)/services/digital-marketing-services/paid-advertising/_components/AdAnatomy";
import CampaignDeliverables, {
  type CampaignDeliverablesData,
} from "@/app/(website)/services/digital-marketing-services/paid-advertising/_components/CampaignDeliverables";
import ChannelTable, {
  type ChannelTableData,
} from "@/app/(website)/services/digital-marketing-services/paid-advertising/_components/ChannelTable";
import WhyChooseClaims, {
  type WhyChooseClaimsData,
} from "@/app/(website)/services/digital-marketing-services/paid-advertising/_components/WhyChooseClaims";
import CtaBand from "@/components/CtaBand";
import RelatedServices from "@/components/RelatedServices";
import { absoluteSiteUrl, servicePagePath } from "../metadata";
import type {
  ServiceDefinition,
  ServicePageContent,
  ServiceRenderContext,
} from "../types";

type PaSections = {
  adAnatomy?: AdAnatomyData;
  channelTable?: ChannelTableData;
  whyChooseClaims?: WhyChooseClaimsData;
  campaignDeliverables?: CampaignDeliverablesData;
};

const DEFAULT_SEO = {
  title: "Paid Advertising Company in Ambernath | Best Company in Ambernath",
  description:
    "S-Sense Media is the best paid advertising company in Ambernath - targeted advertising that earns real business growth, placed by research and analytics, not hope.",
  keywords: [
    "Paid Advertising best company in Ambernath",
    "paid advertising company in Ambernath",
    "best company in Ambernath",
  ],
};

const DEFAULT_HERO = {
  title: "Reach your target audience with powerful paid advertising.",
  description:
    "Scale with the paid advertising best company in Ambernath - unlock targeted advertising and real business growth — campaigns placed by research and analytics, not hope.",
};

const DEFAULT_CTA = {
  heading: "Ready to take your marketing to the next level?",
  description:
    "Tell us what you're advertising today — we'll tell you where the budget should go. The first conversation is free. Choose Ambernath's best company for paid advertising.",
};

const DEFAULT_FAQS = [
  {
    question:
      "Can paid advertising help a business reach customers who are actively searching for its services?",
    answer:
      "Yes, search advertising helps businesses appear in front of users searching for relevant products or services, making it easier to attract high-intent prospects.",
  },
  {
    question:
      "How do you decide which advertising platform is suitable for a business?",
    answer:
      "Platform selection depends on the target audience, business goals, industry, budget, and customer behaviour. This helps create campaigns suited to the business's marketing needs.",
  },
  {
    question:
      "What happens when paid ad campaigns receive clicks but generate very few enquiries?",
    answer:
      "Campaigns can be reviewed for audience targeting, ad messaging, keyword relevance, landing page experience, and conversion tracking to identify where potential customers are dropping off.",
  },
  {
    question:
      "Can paid advertising campaigns be adjusted according to changing business budgets and goals?",
    answer:
      "Yes, campaign budgets, audience targeting, bidding strategies, and ad creatives can be adjusted based on performance and changing business objectives.",
  },
];

function buildJsonLd(content: ServicePageContent, ctx: ServiceRenderContext) {
  const path = servicePagePath(paDefinition, ctx);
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
      name: "Paid Advertising",
      item: absoluteSiteUrl(paDefinition.baseHref),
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

export const paDefinition: ServiceDefinition = {
  key: "digital-marketing-services/paid-advertising",
  category: "digital-marketing-services",
  serviceSlug: "paid-advertising",
  label: "Paid Advertising",
  groupLabel: "Digital marketing services",
  baseHref: "/services/digital-marketing-services/paid-advertising",
  defaults: () => ({
    seo: { ...DEFAULT_SEO, keywords: [...DEFAULT_SEO.keywords] },
    hero: { ...DEFAULT_HERO },
    cta: { ...DEFAULT_CTA },
    faqs: DEFAULT_FAQS.map((faq) => ({ ...faq })),
    sections: {},
  }),
  render: (content, ctx) => {
    const s = content.sections as Partial<PaSections>;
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
          eyeBrow="Paid advertising"
          title={content.hero.title}
          description={content.hero.description}
          primaryText="Get a free quote"
          primaryLink="/contact-us"
          secondaryText="See our case studies"
          secondaryLink="/portfolio"
        />
        <AdAnatomy data={s.adAnatomy} />
        <ChannelTable data={s.channelTable} />
        <WhyChooseClaims data={s.whyChooseClaims} />
        <CampaignDeliverables data={s.campaignDeliverables} />
        <RelatedServices
          current={paDefinition.baseHref}
          group={{
            prefix: "/services/digital-marketing-services/",
            label: "Other digital marketing services",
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
