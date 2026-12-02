import type { Metadata } from "next";
import { openGraphPage, twitterPage } from "../../../_lib/meta";
import BusinessServiceHero from "@/app/(website)/_components/BusinesssServiceHero";
import CtaBand from "@/components/CtaBand";
import RelatedServices from "@/components/RelatedServices";
import DeliverablesPoster from "./_components/DeliverablesPoster";
import FormatSpecimen from "./_components/FormatSpecimen";
import WhyChoosePane from "./_components/WhyChoosePane";

export const metadata: Metadata = {
  title:
    "Graphic Designing & Video Editing Company in Ambernath | Best Company in Ambernath",
  description:
    "S-Sense Media is the best graphic designing & video editing company in Ambernath - logos, brochures, social graphics, website banners and polished video edits under one roof.",
  keywords: [
    "Graphic Designing & Video Editing best company in Ambernath",
    "graphic designing company in Ambernath",
    "best company in Ambernath",
  ],
  openGraph: openGraphPage({
    title:
      "Graphic Designing & Video Editing Company in Ambernath | Best Company in Ambernath",
    description:
      "S-Sense Media is the best graphic designing & video editing company in Ambernath - logos, brochures, social graphics, website banners and polished video edits under one roof.",
    url: "/services/business-services/graphic-designing-&-video-editing",
  }),
  twitter: twitterPage({
    title:
      "Graphic Designing & Video Editing Company in Ambernath | Best Company in Ambernath",
    description:
      "S-Sense Media is the best graphic designing & video editing company in Ambernath - logos, brochures, social graphics, website banners and polished video edits under one roof.",
  }),
};

export default function GraphicDesigningAndVideoEditing() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.s-sensemedia.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Graphic Designing & Video Editing",
          item: "https://www.s-sensemedia.com/services/business-services/graphic-designing-&-video-editing",
        },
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
          name: "Why choose S-Sense Media for graphic designing and video editing in Ambernath?",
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
        description="Trust the graphic designing & video editing best company in Ambernath - elevate your brand and captivate your audience with graphic design and video editing that people actually stop for - from first logo to final cut."
        primaryLink="/contact-us"
        primaryText="Get a free quote"
        secondaryLink="/portfolio"
        secondaryText=" See our case studies"
      />
      <FormatSpecimen />
      <WhyChoosePane />
      <DeliverablesPoster />
      <RelatedServices current="/services/business-services/graphic-designing-&-video-editing" />
      <CtaBand
        heading="Ready to take your brand to the next level?"
        description="Tell us what needs designing or editing - we'll send a clear quote after a short call. Choose Ambernath's best company for graphic designing & video editing."
        primary={{ label: "Get a free quote", href: "/contact-us" }}
      />
    </>
  );
}
