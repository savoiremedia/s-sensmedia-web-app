import BusinessServiceHero from "@/app/(website)/_components/BusinesssServiceHero";
import IntroStatement, {
  type IntroStatementData,
} from "@/app/(website)/services/digital-marketing-services/ecommerce-marketing/_components/IntroStatement";
import StoreJourney, {
  type StoreJourneyData,
} from "@/app/(website)/services/digital-marketing-services/ecommerce-marketing/_components/StoreJourney";
import WhySelectLedger, {
  type WhySelectLedgerData,
} from "@/app/(website)/services/digital-marketing-services/ecommerce-marketing/_components/WhySelectLedger";
import CtaBand from "@/components/CtaBand";
import RelatedServices from "@/components/RelatedServices";
import { absoluteSiteUrl, servicePagePath } from "../metadata";
import type {
  ServiceDefinition,
  ServicePageContent,
  ServiceRenderContext,
} from "../types";

type EcSections = {
  introStatement?: IntroStatementData;
  storeJourney?: StoreJourneyData;
  whySelectLedger?: WhySelectLedgerData;
};

const DEFAULT_SEO = {
  title:
    "E-commerce Marketing Company in Ambernath | Best Company in Ambernath",
  description:
    "S-Sense Media is the best e-commerce marketing company in Ambernath - increase online sales with campaigns built on data, not guesswork, from first click to repeat buyer.",
  keywords: [
    "E-commerce Marketing best company in Ambernath",
    "ecommerce marketing company in Ambernath",
    "best company in Ambernath",
  ],
};

const DEFAULT_HERO = {
  title: "Unlock the power of e-commerce marketing.",
  description:
    "Grow with the e-commerce marketing best company in Ambernath - take control of the digital environment and increase your online sales - with campaigns built on data, not guesswork.",
};

const DEFAULT_CTA = {
  heading: "Ready to advance your e-commerce business?",
  description:
    "Tell us where your store stands today - we'll tell you what we'd do about it. The first conversation is free. Partner with Ambernath's best company for e-commerce marketing.",
};

const DEFAULT_FAQS = [
  {
    question: "What is eCommerce marketing?",
    answer:
      "eCommerce marketing involves promoting online stores through SEO, paid advertising, social media, and other digital strategies to increase traffic and sales.",
  },
  {
    question: "What eCommerce marketing services does S-Sense Media offer?",
    answer:
      "S-Sense Media offers eCommerce SEO, social media marketing, Google Ads, product promotion, and conversion-focused marketing strategies.",
  },
  {
    question: "How can eCommerce marketing increase online sales?",
    answer:
      "It helps attract potential customers, improve product visibility, drive targeted traffic, and encourage more purchases.",
  },
  {
    question: "Why choose S-Sense Media for eCommerce marketing services?",
    answer:
      "S-Sense Media combines digital marketing strategies to improve online store visibility, reach relevant customers, and support business growth.",
  },
];

function buildJsonLd(content: ServicePageContent, ctx: ServiceRenderContext) {
  const path = servicePagePath(ecDefinition, ctx);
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
      name: "E-commerce Marketing",
      item: absoluteSiteUrl(ecDefinition.baseHref),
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

export const ecDefinition: ServiceDefinition = {
  key: "digital-marketing-services/ecommerce-marketing",
  category: "digital-marketing-services",
  serviceSlug: "ecommerce-marketing",
  label: "E-commerce Marketing",
  groupLabel: "Digital marketing services",
  baseHref: "/services/digital-marketing-services/ecommerce-marketing",
  defaults: () => ({
    seo: { ...DEFAULT_SEO, keywords: [...DEFAULT_SEO.keywords] },
    hero: { ...DEFAULT_HERO },
    cta: { ...DEFAULT_CTA },
    faqs: DEFAULT_FAQS.map((faq) => ({ ...faq })),
    sections: {},
  }),
  render: (content, ctx) => {
    const s = content.sections as Partial<EcSections>;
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
          eyeBrow="E-commerce marketing"
          title={content.hero.title}
          description={content.hero.description}
          primaryText="Get a free quote"
          primaryLink="/contact-us"
          secondaryText="See our case studies"
          secondaryLink="/portfolio"
        />
        <IntroStatement data={s.introStatement} />
        <StoreJourney data={s.storeJourney} />
        <WhySelectLedger data={s.whySelectLedger} />
        <RelatedServices
          current={ecDefinition.baseHref}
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
