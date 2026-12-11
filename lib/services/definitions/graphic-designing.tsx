import BusinessServiceHero from "@/app/(website)/_components/BusinesssServiceHero";
import DeliverablesPoster, {
  type DeliverablesPosterData,
} from "@/app/(website)/services/business-services/graphic-designing-&-video-editing/_components/DeliverablesPoster";
import FormatSpecimen, {
  type FormatSpecimenData,
} from "@/app/(website)/services/business-services/graphic-designing-&-video-editing/_components/FormatSpecimen";
import WhyChoosePane, {
  type WhyChoosePaneData,
} from "@/app/(website)/services/business-services/graphic-designing-&-video-editing/_components/WhyChoosePane";
import CtaBand from "@/components/CtaBand";
import RelatedServices from "@/components/RelatedServices";
import { absoluteSiteUrl, servicePagePath } from "../metadata";
import type {
  ServiceDefinition,
  ServicePageContent,
  ServiceRenderContext,
} from "../types";

type GdveSections = {
  formatSpecimen?: FormatSpecimenData;
  whyChoosePane?: WhyChoosePaneData;
  deliverablesPoster?: DeliverablesPosterData;
};

const DEFAULT_SEO = {
  title:
    "Graphic Designing & Video Editing Company in Ambernath | Best Company in Ambernath",
  description:
    "S-Sense Media is the best graphic designing & video editing company in Ambernath - logos, brochures, social graphics, website banners and polished video edits under one roof.",
  keywords: [
    "Graphic Designing & Video Editing best company in Ambernath",
    "graphic designing company in Ambernath",
    "best company in Ambernath",
  ],
};

const DEFAULT_HERO = {
  title: "Your one-stop shop for captivating visuals.",
  description:
    "Trust the graphic designing & video editing best company in Ambernath - elevate your brand and captivate your audience with graphic design and video editing that people actually stop for - from first logo to final cut.",
};

const DEFAULT_CTA = {
  heading: "Ready to take your brand to the next level?",
  description:
    "Tell us what needs designing or editing - we'll send a clear quote after a short call. Choose Ambernath's best company for graphic designing & video editing.",
};

const DEFAULT_FAQS = [
  {
    question: "What graphic designing services does S-Sense Media offer?",
    answer:
      "S-Sense Media offers logo design, brochure design, social media graphics, website banners, and advertising creatives to strengthen brand identity.",
  },
  {
    question: "Does S-Sense Media provide professional video editing services?",
    answer:
      "Yes, S-Sense Media provides video editing for brand films, promotional videos, product explainers, reels, and social media content.",
  },
  {
    question:
      "How can graphic designing and video editing help grow a business?",
    answer:
      "They help build brand recognition, attract audiences, improve engagement, and communicate business messages effectively.",
  },
  {
    question:
      "Why choose S-Sense Media for graphic designing and video editing in Ambernath?",
    answer:
      "S-Sense Media combines creative designing and professional video editing to help businesses build a strong visual identity and improve marketing communication.",
  },
];

function buildJsonLd(content: ServicePageContent, ctx: ServiceRenderContext) {
  const path = servicePagePath(gdveDefinition, ctx);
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
      name: "Graphic Designing & Video Editing",
      item: absoluteSiteUrl(gdveDefinition.baseHref),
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

export const gdveDefinition: ServiceDefinition = {
  key: "business-services/graphic-designing-&-video-editing",
  category: "business-services",
  serviceSlug: "graphic-designing-&-video-editing",
  label: "Graphic Designing & Video Editing",
  groupLabel: "Business services",
  baseHref: "/services/business-services/graphic-designing-&-video-editing",
  defaults: () => ({
    seo: { ...DEFAULT_SEO, keywords: [...DEFAULT_SEO.keywords] },
    hero: { ...DEFAULT_HERO },
    cta: { ...DEFAULT_CTA },
    faqs: DEFAULT_FAQS.map((faq) => ({ ...faq })),
    sections: {},
  }),
  render: (content, ctx) => {
    const s = content.sections as Partial<GdveSections>;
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
          eyeBrow="Business strategy &amp; marketing"
          title={content.hero.title}
          description={content.hero.description}
          primaryText="Get a free quote"
          primaryLink="/contact-us"
          secondaryText=" See our case studies"
          secondaryLink="/portfolio"
        />
        <FormatSpecimen data={s.formatSpecimen} />
        <WhyChoosePane data={s.whyChoosePane} />
        <DeliverablesPoster data={s.deliverablesPoster} />
        <RelatedServices current={gdveDefinition.baseHref} />
        <CtaBand
          heading={content.cta.heading}
          description={content.cta.description}
          primary={{ label: "Get a free quote", href: "/contact-us" }}
        />
      </>
    );
  },
};
