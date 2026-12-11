import BusinessServiceHero from "@/app/(website)/_components/BusinesssServiceHero";
import CollaborationSteps, {
  type CollaborationStepsData,
} from "@/app/(website)/services/digital-marketing-services/influencer-marketing/_components/CollaborationSteps";
import MatchBand, {
  type MatchBandData,
} from "@/app/(website)/services/digital-marketing-services/influencer-marketing/_components/MatchBand";
import TheNetwork, {
  type TheNetworkData,
} from "@/app/(website)/services/digital-marketing-services/influencer-marketing/_components/TheNetwork";
import WhatYouGet, {
  type WhatYouGetData,
} from "@/app/(website)/services/digital-marketing-services/influencer-marketing/_components/WhatYouGet";
import WhyChoose, {
  type WhyChooseData,
} from "@/app/(website)/services/digital-marketing-services/influencer-marketing/_components/WhyChoose";
import CtaBand from "@/components/CtaBand";
import RelatedServices from "@/components/RelatedServices";
import { absoluteSiteUrl, servicePagePath } from "../metadata";
import type {
  ServiceDefinition,
  ServicePageContent,
  ServiceRenderContext,
} from "../types";

type ImSections = {
  theNetwork?: TheNetworkData;
  matchBand?: MatchBandData;
  collaborationSteps?: CollaborationStepsData;
  whyChoose?: WhyChooseData;
  whatYouGet?: WhatYouGetData;
};

const DEFAULT_SEO = {
  title:
    "Influencer Marketing Company in Ambernath | Best Company in Ambernath",
  description:
    "S-Sense Media is the best influencer marketing company in Ambernath - strategic influencer collaborations, briefed, produced and measured end to end.",
  keywords: [
    "Influencer Marketing best company in Ambernath",
    "influencer marketing company in Ambernath",
    "best company in Ambernath",
  ],
};

const DEFAULT_HERO = {
  title: "Influencer marketing that reaches the right people.",
  description:
    "Work with the influencer marketing best company in Ambernath - we act as matchmakers in the influencer sphere — selecting the ideal collaboration for your brand, audience and goals, then running it end to end.",
};

const DEFAULT_CTA = {
  heading: "Ready to find your creator match?",
  description:
    "Tell us who you want to reach — we'll tell you who we'd put in front of them. The first conversation is free. Work with Ambernath's best company for influencer marketing.",
  secondary: { label: "See our case studies", href: "/portfolio" },
};

const DEFAULT_FAQS = [
  {
    question: "What is influencer marketing?",
    answer:
      "Influencer marketing promotes brands through content creators who have an engaged audience and can influence purchasing decisions.",
  },
  {
    question: "What influencer marketing services does S-Sense Media provide?",
    answer:
      "S-Sense Media helps businesses with influencer identification, campaign planning, creator collaborations, content promotion, and campaign management.",
  },
  {
    question: "How does influencer marketing benefit businesses?",
    answer:
      "It helps increase brand awareness, build audience trust, improve engagement, and reach potential customers.",
  },
  {
    question:
      "How does S-Sense Media choose the right influencers for a brand?",
    answer:
      "S-Sense Media considers audience relevance, engagement, content quality, and brand compatibility when selecting influencers for campaigns.",
  },
];

function buildJsonLd(content: ServicePageContent, ctx: ServiceRenderContext) {
  const path = servicePagePath(imDefinition, ctx);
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
      name: "Influencer Marketing",
      item: absoluteSiteUrl(imDefinition.baseHref),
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

export const imDefinition: ServiceDefinition = {
  key: "digital-marketing-services/influencer-marketing",
  category: "digital-marketing-services",
  serviceSlug: "influencer-marketing",
  label: "Influencer Marketing",
  groupLabel: "Digital marketing services",
  baseHref: "/services/digital-marketing-services/influencer-marketing",
  defaults: () => ({
    seo: { ...DEFAULT_SEO, keywords: [...DEFAULT_SEO.keywords] },
    hero: { ...DEFAULT_HERO },
    cta: { ...DEFAULT_CTA },
    faqs: DEFAULT_FAQS.map((faq) => ({ ...faq })),
    sections: {},
  }),
  render: (content, ctx) => {
    const s = content.sections as Partial<ImSections>;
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
          eyeBrow="Influencer marketing"
          title={content.hero.title}
          description={content.hero.description}
          primaryText="Get a free trial"
          primaryLink="/contact-us"
          secondaryText="See our case studies"
          secondaryLink="/portfolio"
        />
        <TheNetwork data={s.theNetwork} />
        <MatchBand data={s.matchBand} />
        <CollaborationSteps data={s.collaborationSteps} />
        <WhyChoose data={s.whyChoose} />
        <WhatYouGet data={s.whatYouGet} />
        <RelatedServices
          current={imDefinition.baseHref}
          group={{
            prefix: "/services/digital-marketing-services/",
            label: "Other digital marketing services",
          }}
        />
        <CtaBand
          heading={content.cta.heading}
          description={content.cta.description}
          primary={{ label: "Get a free trial", href: "/contact-us" }}
          secondary={content.cta.secondary}
        />
      </>
    );
  },
};
