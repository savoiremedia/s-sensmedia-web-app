import BusinessServiceHero from "@/app/(website)/_components/BusinesssServiceHero";
import ContentCalendar, {
  type ContentCalendarData,
} from "@/app/(website)/services/digital-marketing-services/social-media-optimization/_components/ContentCalendar";
import SmoOutcomes, {
  type SmoOutcomesData,
} from "@/app/(website)/services/digital-marketing-services/social-media-optimization/_components/SmoOutcomes";
import WhyChooseSmo, {
  type WhyChooseSmoData,
} from "@/app/(website)/services/digital-marketing-services/social-media-optimization/_components/WhyChooseSmo";
import CrossedRibbons from "@/components/CrossedRibbons";
import CtaBand from "@/components/CtaBand";
import RelatedServices from "@/components/RelatedServices";
import { RIBBON_WORDS } from "@/lib/constant/social-media-optimization";
import { absoluteSiteUrl, servicePagePath } from "../metadata";
import type {
  ServiceDefinition,
  ServicePageContent,
  ServiceRenderContext,
} from "../types";

type SmoSections = {
  contentCalendar?: ContentCalendarData;
  whyChooseSmo?: WhyChooseSmoData;
  smoOutcomes?: SmoOutcomesData;
};

const DEFAULT_SEO = {
  title:
    "Social Media Optimization Company in Ambernath | Best Company in Ambernath",
  description:
    "S-Sense Media is the best social media optimization company in Ambernath - SMO that grows your reach, engagement and conversions with data-driven optimization.",
  keywords: [
    "Social Media Optimization best company in Ambernath",
    "social media optimization company in Ambernath",
    "best company in Ambernath",
  ],
};

const DEFAULT_HERO = {
  title: "Grow reach with social media optimization.",
  description:
    "Grow with the social media optimization best company in Ambernath. A strong social media presence is essential, not an extravagance. We navigate the changing landscape with data-driven optimization - so your reach keeps growing.",
};

const DEFAULT_CTA = {
  heading: "Ready to make every week count?",
  description:
    "Tell us what you're posting today - we'll tell you what we'd schedule instead. The first conversation is free. Grow with Ambernath's best company for social media optimization.",
};

const DEFAULT_FAQS = [
  {
    question:
      "How can social media optimization improve the discoverability of a business profile?",
    answer:
      "SMO improves profile information, keyword placement, hashtags, content structure, and consistency to make business profiles easier to discover.",
  },
  {
    question:
      "Does social media optimization help businesses grow without relying entirely on paid promotions?",
    answer:
      "Yes, optimized profiles and relevant content can improve organic visibility, attract potential followers, and encourage audience engagement without depending entirely on paid campaigns.",
  },
  {
    question:
      "What should be optimized when a business receives profile visits but very few followers?",
    answer:
      "The profile bio, branding, content relevance, highlights, pinned posts, and calls to action should be reviewed to encourage visitors to follow the account.",
  },
  {
    question: "How is social media optimization performance measured?",
    answer:
      "Performance can be evaluated through profile visits, organic reach, follower growth, content interactions, shares, saves, and audience engagement.",
  },
];

function buildJsonLd(content: ServicePageContent, ctx: ServiceRenderContext) {
  const path = servicePagePath(smoDefinition, ctx);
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
      name: "Social Media Optimization",
      item: absoluteSiteUrl(smoDefinition.baseHref),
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

export const smoDefinition: ServiceDefinition = {
  key: "digital-marketing-services/social-media-optimization",
  category: "digital-marketing-services",
  serviceSlug: "social-media-optimization",
  label: "Social Media Optimization",
  groupLabel: "Digital marketing services",
  baseHref: "/services/digital-marketing-services/social-media-optimization",
  defaults: () => ({
    seo: { ...DEFAULT_SEO, keywords: [...DEFAULT_SEO.keywords] },
    hero: { ...DEFAULT_HERO },
    cta: { ...DEFAULT_CTA },
    faqs: DEFAULT_FAQS.map((faq) => ({ ...faq })),
    sections: {},
  }),
  render: (content, ctx) => {
    const s = content.sections as Partial<SmoSections>;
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
          primaryText="Get a free audit"
          primaryLink="/contact-us"
          secondaryText="See our case studies"
          secondaryLink="/portfolio/"
        />
        <ContentCalendar data={s.contentCalendar} />
        <WhyChooseSmo data={s.whyChooseSmo} />
        <CrossedRibbons
          words={RIBBON_WORDS}
          className="border-t bg-white py-12 md:py-16"
        />
        <SmoOutcomes data={s.smoOutcomes} />
        <RelatedServices
          current={smoDefinition.baseHref}
          group={{
            prefix: "/services/digital-marketing-services/",
            label: "Other digital marketing services",
          }}
        />
        <CtaBand
          heading={content.cta.heading}
          description={content.cta.description}
          primary={{ label: "Get a free audit", href: "/contact-us" }}
        />
      </>
    );
  },
};
