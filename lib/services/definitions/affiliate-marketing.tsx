import BusinessServiceHero from "@/app/(website)/_components/BusinesssServiceHero";
import ProgrammeIntro, {
  type ProgrammeIntroData,
} from "@/app/(website)/services/digital-marketing-services/affiliate-marketing/_components/ProgrammeIntro";
import ProgrammeLedger, {
  type ProgrammeLedgerData,
} from "@/app/(website)/services/digital-marketing-services/affiliate-marketing/_components/ProgrammeLedger";
import ReferralPanel, {
  type ReferralPanelData,
} from "@/app/(website)/services/digital-marketing-services/affiliate-marketing/_components/ReferralPanel";
import WhyAffiliate, {
  type WhyAffiliateData,
} from "@/app/(website)/services/digital-marketing-services/affiliate-marketing/_components/WhyAffiliate";
import CtaBand from "@/components/CtaBand";
import RelatedServices from "@/components/RelatedServices";
import { absoluteSiteUrl, servicePagePath } from "../metadata";
import type {
  ServiceDefinition,
  ServicePageContent,
  ServiceRenderContext,
} from "../types";

type AfSections = {
  programmeIntro?: ProgrammeIntroData;
  referralPanel?: ReferralPanelData;
  programmeLedger?: ProgrammeLedgerData;
  whyAffiliate?: WhyAffiliateData;
};

const DEFAULT_SEO = {
  title: "Affiliate Marketing Company in Ambernath | Best Company in Ambernath",
  description:
    "S-Sense Media is the best affiliate marketing company in Ambernath - become an affiliate partner with competitive commissions, real-time tracking and support.",
  keywords: [
    "Affiliate Marketing best company in Ambernath",
    "affiliate marketing company in Ambernath",
    "best company in Ambernath",
  ],
};

const DEFAULT_HERO = {
  title: "Extra earning potential: become an affiliate partner.",
  description:
    "Partner with the affiliate marketing best company in Ambernath - unlock a world of revenue opportunities - whether you're a seasoned marketer or just starting, we equip you with the tools and support to maximize your earning",
};

const DEFAULT_CTA = {
  heading: "Join the affiliate programme today.",
  description:
    "Tell us where your audience is - we'll tell you what the programme could pay. The first conversation is free. Join Ambernath's best company for affiliate marketing.",
};

const DEFAULT_FAQS = [
  {
    question: "What is affiliate marketing and how does it work?",
    answer:
      "Affiliate marketing is a performance-based marketing strategy where partners earn commissions by promoting products or services through unique referral links.",
  },
  {
    question: "How can I become an affiliate partner with S-Sense Media?",
    answer:
      "You can join the S-Sense Media affiliate programme by submitting your interest and connecting with the team to explore partnership opportunities.",
  },
  {
    question: "How do affiliate partners earn commissions?",
    answer:
      "Affiliate partners earn commissions on qualified leads or sales generated through their unique referral links, with performance tracked through a dashboard.",
  },
  {
    question: "What are the benefits of affiliate marketing for businesses?",
    answer:
      "Affiliate marketing helps businesses expand their reach, attract targeted audiences, increase brand awareness, and generate sales with performance-based costs.",
  },
];

function buildJsonLd(content: ServicePageContent, ctx: ServiceRenderContext) {
  const path = servicePagePath(afDefinition, ctx);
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
      name: "Affiliate Marketing",
      item: absoluteSiteUrl(afDefinition.baseHref),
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

export const afDefinition: ServiceDefinition = {
  key: "digital-marketing-services/affiliate-marketing",
  category: "digital-marketing-services",
  serviceSlug: "affiliate-marketing",
  label: "Affiliate Marketing",
  groupLabel: "Digital marketing services",
  baseHref: "/services/digital-marketing-services/affiliate-marketing",
  defaults: () => ({
    seo: { ...DEFAULT_SEO, keywords: [...DEFAULT_SEO.keywords] },
    hero: { ...DEFAULT_HERO },
    cta: { ...DEFAULT_CTA },
    faqs: DEFAULT_FAQS.map((faq) => ({ ...faq })),
    sections: {},
  }),
  render: (content, ctx) => {
    const s = content.sections as Partial<AfSections>;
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
          eyeBrow="Affiliate marketing"
          title={content.hero.title}
          description={content.hero.description}
          primaryText="Become an affiliate"
          primaryLink="/contact-us"
          secondaryText="See our case studies"
          secondaryLink="/portfolio"
        />
        <ProgrammeIntro data={s.programmeIntro} />
        <ReferralPanel data={s.referralPanel} />
        <ProgrammeLedger data={s.programmeLedger} />
        <WhyAffiliate data={s.whyAffiliate} />
        <RelatedServices
          current={afDefinition.baseHref}
          group={{
            prefix: "/services/digital-marketing-services/",
            label: "Other digital marketing services",
          }}
        />
        <CtaBand
          heading={content.cta.heading}
          description={content.cta.description}
          primary={{ label: "Become an affiliate", href: "/contact-us" }}
        />
      </>
    );
  },
};
