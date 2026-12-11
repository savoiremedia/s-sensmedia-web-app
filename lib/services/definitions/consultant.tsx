import BusinessServiceHero from "@/app/(website)/_components/BusinesssServiceHero";
import BookingPanel, {
  type BookingPanelData,
} from "@/app/(website)/services/business-services/consultant/_components/BookingPanel";
import WhatYouGet, {
  type WhatYouGetData,
} from "@/app/(website)/services/business-services/consultant/_components/WhatYouGet";
import WhyChooseChecklist, {
  type WhyChooseChecklistData,
} from "@/app/(website)/services/business-services/consultant/_components/WhyChooseChecklist";
import CtaBand from "@/components/CtaBand";
import RelatedServices from "@/components/RelatedServices";
import { absoluteSiteUrl, servicePagePath } from "../metadata";
import type {
  ServiceDefinition,
  ServicePageContent,
  ServiceRenderContext,
} from "../types";

const CONSULTATION_CALENDLY_URL = "https://calendly.com/s-sensemedia/30min";

type ConsultantSections = {
  whyChooseChecklist?: WhyChooseChecklistData;
  whatYouGet?: WhatYouGetData;
  bookingPanel?: BookingPanelData;
};

const DEFAULT_SEO = {
  title: "Business Consultant in Ambernath | Best Company in Ambernath",
  description:
    "S-Sense Media is the best business consultant company in Ambernath - data-driven strategy and creative that help you navigate the media landscape. Book a free 30-minute consultation.",
  keywords: [
    "Business Consultant best company in Ambernath",
    "business consultant in Ambernath",
    "best company in Ambernath",
  ],
};

const DEFAULT_HERO = {
  title: "Navigate the evolving media landscape with confidence",
  description:
    "Partner with the business consultant best company in Ambernath. Media moves quickly, and it's easy to feel lost in it. We help you cut through the complexity — and unlock the full potential of your business.",
};

const DEFAULT_CTA = {
  heading: "Ready to take your business to the next level?",
  description:
    "Talk through the landscape with us - where you are today, and where the right strategy could take you. Your best company in Ambernath for business consulting is one call away.",
  secondary: { label: "Send us a message", href: "/contact-us" },
};

const DEFAULT_FAQS = [
  {
    question: "What does a business consultant at S-Sense Media do?",
    answer:
      "We help you cut through the complexity of the fast-moving media landscape and unlock the full potential of your business. We combine data-driven strategy, creative and execution, covering media mix planning, channel allocation and budget split.",
  },
  {
    question: "What does every consulting engagement include?",
    answer:
      "Every engagement has three pillars. First, a comprehensive consultation where we understand your business goals, target market and budget, then draw up a plan to hit them. Second, a multi-channel approach covering social media, digital advertising, content marketing and PR. Third, continuous support, with ongoing guidance after the first consultation.",
  },
  {
    question:
      "How is S-Sense Media's consulting different from a typical agency report?",
    answer:
      "We do not hand you a long PDF and disappear. We work as an embedded growth team with a dedicated growth pod, weekly sprints, shared dashboards and a direct channel with senior strategists, so strategy turns into measurable results.",
  },
  {
    question: "Can I talk to a consultant before committing?",
    answer:
      "Yes. The first 30-minute conversation is free. There is no pitch deck, just questions about where your business is today and what we would do about it. You can book the call online, and no card is needed.",
  },
];

function buildJsonLd(content: ServicePageContent, ctx: ServiceRenderContext) {
  const path = servicePagePath(consultantDefinition, ctx);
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
      name: "Consultant",
      item: absoluteSiteUrl(consultantDefinition.baseHref),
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

export const consultantDefinition: ServiceDefinition = {
  key: "business-services/consultant",
  category: "business-services",
  serviceSlug: "consultant",
  label: "Consultant",
  groupLabel: "Business services",
  baseHref: "/services/business-services/consultant",
  defaults: () => ({
    seo: { ...DEFAULT_SEO, keywords: [...DEFAULT_SEO.keywords] },
    hero: { ...DEFAULT_HERO },
    cta: { ...DEFAULT_CTA },
    faqs: DEFAULT_FAQS.map((faq) => ({ ...faq })),
    sections: {},
  }),
  render: (content, ctx) => {
    const s = content.sections as Partial<ConsultantSections>;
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
          eyeBrow="Business strategy &amp; consulting"
          title={content.hero.title}
          description={content.hero.description}
          primaryText="Book a 30-minute call"
          primaryLink={CONSULTATION_CALENDLY_URL}
          secondaryText=" See our case studies"
          secondaryLink="/portfolio"
        />
        <WhyChooseChecklist data={s.whyChooseChecklist} />
        <WhatYouGet data={s.whatYouGet} />
        <BookingPanel data={s.bookingPanel} />
        <RelatedServices current={consultantDefinition.baseHref} />
        <CtaBand
          heading={content.cta.heading}
          description={content.cta.description}
          primary={{
            label: "Book a 30-minute call",
            href: CONSULTATION_CALENDLY_URL,
          }}
          secondary={content.cta.secondary}
        />
      </>
    );
  },
};
