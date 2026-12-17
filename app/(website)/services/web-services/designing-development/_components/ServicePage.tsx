import { Suspense } from "react";
import BusinessServiceHero from "@/app/(website)/_components/BusinesssServiceHero";
import CtaBand from "@/components/CtaBand";
import LocationLinks from "@/components/LocationLinks";
import RelatedServices from "@/components/RelatedServices";
import BuildSpec from "./BuildSpec";
import BuildTimeline from "./BuildTimeline";
import SiteSkeleton from "./SiteSkeleton";
import SpecStrip from "./SpecStrip";
import WhatYouGet from "./WhatYouGet";
import WhyChoose from "./WhyChoose";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.s-sensemedia.com";
const SERVICE_PATH = "/services/web-services/designing-development";

/**
 * Body of the designing & development page. The default (Ambernath) page and
 * every /<location> variant render this, with `location` swapped in.
 */
export default function ServicePage({
  location = "Ambernath",
  locationSlug,
}: {
  location?: string;
  locationSlug?: string;
}) {
  const serviceUrl = `${SITE_URL}${SERVICE_PATH}`;
  const locationUrl = locationSlug
    ? `${SITE_URL}${SERVICE_PATH}/${locationSlug}`
    : null;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${SITE_URL}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Designing & Development",
          item: serviceUrl,
        },
        ...(locationUrl
          ? [
              {
                "@type": "ListItem",
                position: 3,
                name: `Designing & Development in ${location}`,
                item: locationUrl,
              },
            ]
          : []),
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What should a business consider before choosing a website design and development service?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A business should consider its target audience, website goals, required features, mobile responsiveness, scalability, and user experience before starting development.",
          },
        },
        {
          "@type": "Question",
          name: "Can an existing business website be redesigned without losing its SEO performance?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, a website can be redesigned while protecting SEO through proper URL management, redirects, metadata preservation, and technical SEO checks.",
          },
        },
        {
          "@type": "Question",
          name: "How does mobile-responsive website design influence customer enquiries?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A mobile-responsive website improves navigation, readability, and accessibility, making it easier for visitors to explore services and submit enquiries.",
          },
        },
        {
          "@type": "Question",
          name: "Can a website be developed with SEO-friendly features from the beginning?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, SEO-friendly development can include clean URL structures, proper heading hierarchy, fast-loading pages, mobile optimisation, and structured data integration.",
          },
        },
      ],
    },
  ];
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <BusinessServiceHero
        title="Your customers judge you by your website. Build one that holds up."
        description={`Partner with the website designing & development best company in ${location} - a site that's slow, dated or hard to edit costs you work you never hear about. We design yours, build it properly and keep it running - so the first place people check you out becomes the reason they get in touch.`}
        primaryText="Get a free quote"
        primaryLink="/contact-us"
        secondaryText="See our case studies"
        secondaryLink="/portfolio/"
      />
      <SpecStrip />
      <SiteSkeleton />
      <WhyChoose location={location} />
      <BuildTimeline />
      <BuildSpec />
      <WhatYouGet />
      <Suspense fallback={null}>
        <LocationLinks
          serviceSlug="designing-development"
          locationSlug={locationSlug}
        />
      </Suspense>
      <RelatedServices
        current="/services/web-services/designing-development"
        locationSlug={locationSlug}
        group={{
          prefix: "/services/web-services/",
          label: "Other web services",
        }}
      />
      <CtaBand
        heading="Ready to take your brand online?"
        description={`Tell us what you're working with today - an idea, a redesign, or a site that's holding you back. The first conversation is free. Partner with ${location}'s best company for website designing & development.`}
        primary={{ label: "Get a free quote", href: "/contact-us" }}
      />
    </>
  );
}
