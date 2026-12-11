import BusinessServiceHero from "@/app/(website)/_components/BusinesssServiceHero";
import DifferentiatorSheet, {
  type DifferentiatorSheetData,
} from "@/app/(website)/services/digital-marketing-services/social-media-marketing/_components/DifferentiatorSheet";
import FeedList, {
  type FeedListData,
} from "@/app/(website)/services/digital-marketing-services/social-media-marketing/_components/FeedList";
import ServicesAccordion, {
  type ServicesAccordionData,
} from "@/app/(website)/services/digital-marketing-services/social-media-marketing/_components/ServicesAccordion";
import CrossedRibbons from "@/components/CrossedRibbons";
import CtaBand from "@/components/CtaBand";
import RelatedServices from "@/components/RelatedServices";
import { HASHTAG_RIBBON } from "@/lib/constant/social-media-marketing";
import { absoluteSiteUrl, servicePagePath } from "../metadata";
import type { ServiceDefinition } from "../types";

type SmmSections = {
  feedList?: FeedListData;
  differentiatorSheet?: DifferentiatorSheetData;
  servicesAccordion?: ServicesAccordionData;
};

const DEFAULT_SEO = {
  title:
    "Social Media Marketing Company in Ambernath | Best Company in Ambernath",
  description:
    "S-Sense Media is the best social media marketing company in Ambernath - a strategically planned social presence that turns followers into brand evangelists.",
  keywords: [
    "Social Media Marketing best company in Ambernath",
    "social media marketing company in Ambernath",
    "best company in Ambernath",
  ],
};

const DEFAULT_HERO = {
  title: "Ignite your business into a brand with social media.",
  description:
    "Partner with the social media marketing best company in Ambernath - a strategically planned presence that expands your voice, starts daily conversations and turns followers into brand evangelists.",
};

const DEFAULT_CTA = {
  heading: "Ready to turn followers into fans?",
  description:
    "Tell us where your presence stands today - we'll tell you what we'd do about it. The first conversation is free. Partner with Ambernath's best company for social media marketing.",
};

const DEFAULT_FAQS = [
  {
    question:
      "How can a business maintain consistent social media engagement without posting every day?",
    answer:
      "A planned content calendar, relevant posts, interactive stories, and regular audience engagement help businesses maintain an active social media presence without daily posting.",
  },
  {
    question:
      "Can social media marketing help convert followers into actual customers?",
    answer:
      "Yes, strategic content, targeted campaigns, clear calls to action, and engaging brand communication can encourage followers to explore services and make enquiries.",
  },
  {
    question:
      "How do you identify which type of content works best for a brand on social media?",
    answer:
      "Content performance is evaluated through reach, saves, shares, comments, clicks, and audience responses to identify what resonates with the target audience.",
  },
  {
    question:
      "Can S-Sense Media manage social media campaigns across multiple platforms?",
    answer:
      "Yes, S-Sense Media supports social media strategy, content creation, scheduling, community management, advertising, and performance reporting across platforms.",
  },
];

export const smmDefinition: ServiceDefinition = {
  key: "digital-marketing-services/social-media-marketing",
  category: "digital-marketing-services",
  serviceSlug: "social-media-marketing",
  label: "Social Media Marketing",
  groupLabel: "Digital marketing services",
  baseHref: "/services/digital-marketing-services/social-media-marketing",
  defaults: () => ({
    seo: { ...DEFAULT_SEO, keywords: [...DEFAULT_SEO.keywords] },
    hero: { ...DEFAULT_HERO },
    cta: { ...DEFAULT_CTA },
    faqs: DEFAULT_FAQS.map((faq) => ({ ...faq })),
    sections: {},
  }),
  render: (content, ctx) => {
    const s = content.sections as Partial<SmmSections>;
    const path = servicePagePath(smmDefinition, ctx);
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
        name: "Social Media Marketing",
        item: absoluteSiteUrl(smmDefinition.baseHref),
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
    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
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
            ]).replace(/</g, "\\u003c"),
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
        <FeedList data={s.feedList} />
        <CrossedRibbons words={HASHTAG_RIBBON} className="border-t" />
        <DifferentiatorSheet data={s.differentiatorSheet} />
        <ServicesAccordion data={s.servicesAccordion} />
        <RelatedServices
          current={smmDefinition.baseHref}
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
