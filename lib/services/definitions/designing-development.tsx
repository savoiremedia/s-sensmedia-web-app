import BusinessServiceHero from "@/app/(website)/_components/BusinesssServiceHero";
import BuildSpec, {
  type BuildSpecData,
} from "@/app/(website)/services/web-services/designing-development/_components/BuildSpec";
import BuildTimeline, {
  type BuildTimelineData,
} from "@/app/(website)/services/web-services/designing-development/_components/BuildTimeline";
import SiteSkeleton, {
  type SiteSkeletonData,
} from "@/app/(website)/services/web-services/designing-development/_components/SiteSkeleton";
import SpecStrip, {
  type SpecStripData,
} from "@/app/(website)/services/web-services/designing-development/_components/SpecStrip";
import WhatYouGet, {
  type WhatYouGetData,
} from "@/app/(website)/services/web-services/designing-development/_components/WhatYouGet";
import WhyChoose, {
  type WhyChooseData,
} from "@/app/(website)/services/web-services/designing-development/_components/WhyChoose";
import CtaBand from "@/components/CtaBand";
import RelatedServices from "@/components/RelatedServices";
import { absoluteSiteUrl, servicePagePath } from "../metadata";
import type {
  ServiceDefinition,
  ServicePageContent,
  ServiceRenderContext,
} from "../types";

type DdSections = {
  specStrip?: SpecStripData;
  siteSkeleton?: SiteSkeletonData;
  whyChoose?: WhyChooseData;
  buildTimeline?: BuildTimelineData;
  buildSpec?: BuildSpecData;
  whatYouGet?: WhatYouGetData;
};

const DEFAULT_SEO = {
  title:
    "Website Designing & Development Company in Ambernath | Best Company in Ambernath",
  description:
    "S-Sense Media is the best website designing & development company in Ambernath - a functional, attractive website that lifts your brand, captivates your audience and produces results.",
  keywords: [
    "Website Designing & Development best company in Ambernath",
    "website designing company in Ambernath",
    "best company in Ambernath",
  ],
};

const DEFAULT_HERO = {
  title: "Your customers judge you by your website. Build one that holds up.",
  description:
    "Partner with the website designing & development best company in Ambernath - a site that's slow, dated or hard to edit costs you work you never hear about. We design yours, build it properly and keep it running - so the first place people check you out becomes the reason they get in touch.",
};

const DEFAULT_CTA = {
  heading: "Ready to take your brand online?",
  description:
    "Tell us what you're working with today - an idea, a redesign, or a site that's holding you back. The first conversation is free. Partner with Ambernath's best company for website designing & development.",
};

const DEFAULT_FAQS = [
  {
    question:
      "What should a business consider before choosing a website design and development service?",
    answer:
      "A business should consider its target audience, website goals, required features, mobile responsiveness, scalability, and user experience before starting development.",
  },
  {
    question:
      "Can an existing business website be redesigned without losing its SEO performance?",
    answer:
      "Yes, a website can be redesigned while protecting SEO through proper URL management, redirects, metadata preservation, and technical SEO checks.",
  },
  {
    question:
      "How does mobile-responsive website design influence customer enquiries?",
    answer:
      "A mobile-responsive website improves navigation, readability, and accessibility, making it easier for visitors to explore services and submit enquiries.",
  },
  {
    question:
      "Can a website be developed with SEO-friendly features from the beginning?",
    answer:
      "Yes, SEO-friendly development can include clean URL structures, proper heading hierarchy, fast-loading pages, mobile optimisation, and structured data integration.",
  },
];

function buildJsonLd(content: ServicePageContent, ctx: ServiceRenderContext) {
  const path = servicePagePath(ddDefinition, ctx);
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
      name: "Designing & Development",
      item: absoluteSiteUrl(ddDefinition.baseHref),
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

export const ddDefinition: ServiceDefinition = {
  key: "web-services/designing-development",
  category: "web-services",
  serviceSlug: "designing-development",
  label: "Designing & Development",
  groupLabel: "Web services",
  baseHref: "/services/web-services/designing-development",
  defaults: () => ({
    seo: { ...DEFAULT_SEO, keywords: [...DEFAULT_SEO.keywords] },
    hero: { ...DEFAULT_HERO },
    cta: { ...DEFAULT_CTA },
    faqs: DEFAULT_FAQS.map((faq) => ({ ...faq })),
    sections: {},
  }),
  render: (content, ctx) => {
    const s = content.sections as Partial<DdSections>;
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
        <SpecStrip data={s.specStrip} />
        <SiteSkeleton data={s.siteSkeleton} />
        <WhyChoose data={s.whyChoose} />
        <BuildTimeline data={s.buildTimeline} />
        <BuildSpec data={s.buildSpec} />
        <WhatYouGet data={s.whatYouGet} />
        <RelatedServices
          current={ddDefinition.baseHref}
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
