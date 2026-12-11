import BusinessServiceHero from "@/app/(website)/_components/BusinesssServiceHero";
import PartnerBenefits, {
  type PartnerBenefitsData,
} from "@/app/(website)/services/business-services/brand-management/_components/PartnerBenefits";
import PositioningStatement, {
  type PositioningStatementData,
} from "@/app/(website)/services/business-services/brand-management/_components/PositioningStatement";
import WhyChooseMatrix, {
  type WhyChooseMatrixData,
} from "@/app/(website)/services/business-services/brand-management/_components/WhyChooseMatrix";
import CtaBand from "@/components/CtaBand";
import RelatedServices from "@/components/RelatedServices";
import { absoluteSiteUrl, servicePagePath } from "../metadata";
import type {
  ServiceDefinition,
  ServicePageContent,
  ServiceRenderContext,
} from "../types";

type BmSections = {
  positioningStatement?: PositioningStatementData;
  partnerBenefits?: PartnerBenefitsData;
  whyChooseMatrix?: WhyChooseMatrixData;
};

const DEFAULT_SEO = {
  title: "Brand Management Company in Ambernath | Best Company in Ambernath",
  description:
    "S-Sense Media is the best brand management company in Ambernath - positioning, identity, content and campaigns that make you the obvious choice.",
  keywords: [
    "Brand Management best company in Ambernath",
    "brand management company in Ambernath",
    "best company in Ambernath",
  ],
};

const DEFAULT_HERO = {
  title: "Brand management that makes you the obvious choice",
  description:
    "Looking for the brand management best company in Ambernath? A brand is more than a tagline and a logo - it's the reason people come back. We build, manage and grow brands end to end: positioning, identity, content and the campaigns that carry them.",
};

const DEFAULT_CTA = {
  heading: "Ready to build a brand people remember?",
  description:
    "Tell us where the brand stands today - we'll tell you what we'd do about it. The first conversation is free. Partner with Ambernath's best company for brand management.",
};

const DEFAULT_FAQS = [
  {
    question: "What does brand management include?",
    answer:
      "Brand management covers the full journey of a brand: positioning, identity, content and the campaigns that carry them. S-Sense Media builds, manages and grows brands end to end.",
  },
  {
    question: "Where does S-Sense Media start when building a brand?",
    answer:
      "We start with positioning. In-depth research on market trends and customer behaviour shapes a clear position your competitors cannot copy. Messaging, identity and every campaign then build on it.",
  },
  {
    question: "How can brand management help my business?",
    answer:
      "It gives you a consistent look and voice across your website, social media and every customer touchpoint. It also builds brand equity, creates loyal customers who return and recommend you, and keeps you out of the price war with creative positioning. As markets change, the brand stays current without losing what makes it recognisable.",
  },
  {
    question: "Why choose S-Sense Media for brand management in Ambernath?",
    answer:
      "We bring sector experience across industries, strategies tailored to your business goals and one plan across online and offline. We use real-time analytics on every brand campaign and keep communication open at every stage. The first conversation is free.",
  },
];

function buildJsonLd(content: ServicePageContent, ctx: ServiceRenderContext) {
  const path = servicePagePath(bmDefinition, ctx);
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
      name: "Brand Management",
      item: absoluteSiteUrl(bmDefinition.baseHref),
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

export const bmDefinition: ServiceDefinition = {
  key: "business-services/brand-management",
  category: "business-services",
  serviceSlug: "brand-management",
  label: "Brand Management",
  groupLabel: "Business services",
  baseHref: "/services/business-services/brand-management",
  defaults: () => ({
    seo: { ...DEFAULT_SEO, keywords: [...DEFAULT_SEO.keywords] },
    hero: { ...DEFAULT_HERO },
    cta: { ...DEFAULT_CTA },
    faqs: DEFAULT_FAQS.map((faq) => ({ ...faq })),
    sections: {},
  }),
  render: (content, ctx) => {
    const s = content.sections as Partial<BmSections>;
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
          eyeBrow="Brand strategy &amp; identity"
          title={content.hero.title}
          description={content.hero.description}
          primaryText="Get a free quote"
          primaryLink="/contact-us"
          secondaryText=" See our case studies"
          secondaryLink="/portfolio"
        />
        <PositioningStatement data={s.positioningStatement} />
        <PartnerBenefits data={s.partnerBenefits} />
        <WhyChooseMatrix data={s.whyChooseMatrix} />
        <RelatedServices current={bmDefinition.baseHref} />
        <CtaBand
          heading={content.cta.heading}
          description={content.cta.description}
          primary={{ label: "Get a free quote", href: "/contact-us" }}
        />
      </>
    );
  },
};
