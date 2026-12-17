import { Suspense } from "react";
import BusinessServiceHero from "@/app/(website)/_components/BusinesssServiceHero";
import CtaBand from "@/components/CtaBand";
import LocationLinks from "@/components/LocationLinks";
import RelatedServices from "@/components/RelatedServices";
import DeliverablesPoster from "./DeliverablesPoster";
import FormatSpecimen from "./FormatSpecimen";
import WhyChoosePane from "./WhyChoosePane";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.s-sensemedia.com";
const SERVICE_PATH =
  "/services/business-services/graphic-designing-&-video-editing";

/**
 * Body of the graphic designing & video editing page. The default
 * (Ambernath) page and every /<location> variant render this, with `location`
 * swapped in.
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
          name: "Graphic Designing & Video Editing",
          item: serviceUrl,
        },
        ...(locationUrl
          ? [
              {
                "@type": "ListItem",
                position: 3,
                name: `Graphic Designing & Video Editing in ${location}`,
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
          name: "What graphic designing services does S-Sense Media offer?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "S-Sense Media offers logo design, brochure design, social media graphics, website banners, and advertising creatives to strengthen brand identity.",
          },
        },
        {
          "@type": "Question",
          name: "Does S-Sense Media provide professional video editing services?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, S-Sense Media provides video editing for brand films, promotional videos, product explainers, reels, and social media content.",
          },
        },
        {
          "@type": "Question",
          name: "How can graphic designing and video editing help grow a business?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "They help build brand recognition, attract audiences, improve engagement, and communicate business messages effectively.",
          },
        },
        {
          "@type": "Question",
          name: `Why choose S-Sense Media for graphic designing and video editing in ${location}?`,
          acceptedAnswer: {
            "@type": "Answer",
            text: "S-Sense Media combines creative designing and professional video editing to help businesses build a strong visual identity and improve marketing communication.",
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
        eyeBrow="Business strategy &amp; marketing"
        title="Your one-stop shop for captivating visuals."
        description={`Trust the graphic designing & video editing best company in ${location} - elevate your brand and captivate your audience with graphic design and video editing that people actually stop for - from first logo to final cut.`}
        primaryLink="/contact-us"
        primaryText="Get a free quote"
        secondaryLink="/portfolio"
        secondaryText=" See our case studies"
      />
      <FormatSpecimen location={location} />
      <WhyChoosePane />
      <DeliverablesPoster />
      <Suspense fallback={null}>
        <LocationLinks
          serviceSlug="graphic-designing-&-video-editing"
          locationSlug={locationSlug}
        />
      </Suspense>
      <RelatedServices
        current="/services/business-services/graphic-designing-&-video-editing"
        locationSlug={locationSlug}
      />
      <CtaBand
        heading="Ready to take your brand to the next level?"
        description={`Tell us what needs designing or editing - we'll send a clear quote after a short call. Choose ${location}'s best company for graphic designing & video editing.`}
        primary={{ label: "Get a free quote", href: "/contact-us" }}
      />
    </>
  );
}
