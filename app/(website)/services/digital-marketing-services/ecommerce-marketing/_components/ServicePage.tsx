import { Suspense } from "react";
import BusinessServiceHero from "@/app/(website)/_components/BusinesssServiceHero";
import CtaBand from "@/components/CtaBand";
import LocationLinks from "@/components/LocationLinks";
import RelatedServices from "@/components/RelatedServices";
import IntroStatement from "./IntroStatement";
import StoreJourney from "./StoreJourney";
import WhySelectLedger from "./WhySelectLedger";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.s-sensemedia.com";
const SERVICE_PATH = "/services/digital-marketing-services/ecommerce-marketing";

/**
 * Body of the e-commerce marketing page. The default (Ambernath) page and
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
          name: "E-commerce Marketing",
          item: serviceUrl,
        },
        ...(locationUrl
          ? [
              {
                "@type": "ListItem",
                position: 3,
                name: `E-commerce Marketing in ${location}`,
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
          name: "What is eCommerce marketing?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "eCommerce marketing involves promoting online stores through SEO, paid advertising, social media, and other digital strategies to increase traffic and sales.",
          },
        },
        {
          "@type": "Question",
          name: "What eCommerce marketing services does S-Sense Media offer?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "S-Sense Media offers eCommerce SEO, social media marketing, Google Ads, product promotion, and conversion-focused marketing strategies.",
          },
        },
        {
          "@type": "Question",
          name: "How can eCommerce marketing increase online sales?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It helps attract potential customers, improve product visibility, drive targeted traffic, and encourage more purchases.",
          },
        },
        {
          "@type": "Question",
          name: "Why choose S-Sense Media for eCommerce marketing services?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "S-Sense Media combines digital marketing strategies to improve online store visibility, reach relevant customers, and support business growth.",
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
        eyeBrow="E-commerce marketing"
        title="Unlock the power of e-commerce marketing."
        description={`Grow with the e-commerce marketing best company in ${location} - take control of the digital environment and increase your online sales - with campaigns built on data, not guesswork.`}
        primaryLink="/contact-us"
        primaryText="Get a free quote"
        secondaryLink="/portfolio"
        secondaryText="See our case studies"
      />
      <IntroStatement location={location} />
      <StoreJourney />
      <WhySelectLedger />
      <Suspense fallback={null}>
        <LocationLinks
          serviceSlug="ecommerce-marketing"
          locationSlug={locationSlug}
        />
      </Suspense>
      <RelatedServices
        current={SERVICE_PATH}
        locationSlug={locationSlug}
        group={{
          prefix: "/services/digital-marketing-services/",
          label: "Other digital marketing services",
        }}
      />
      <CtaBand
        heading="Ready to advance your e-commerce business?"
        description={`Tell us where your store stands today - we'll tell you what we'd do about it. The first conversation is free. Partner with ${location}'s best company for e-commerce marketing.`}
        primary={{ label: "Get a free quote", href: "/contact-us" }}
      />
    </>
  );
}
