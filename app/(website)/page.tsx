import type { Metadata } from "next";
import { Suspense } from "react";
import CrossedRibbons from "@/components/CrossedRibbons";
import { openGraphPage, twitterPage } from "./_lib/meta";
import CtaBand from "@/components/CtaBand";
import ClientVoice from "./_components/ClientVoice";
import CommonQuestions from "./_components/CommonQuestions";
import ConsultBooking from "./_components/ConsultBooking";
import HiringTeaser from "./_components/HiringTeaser";
import HomeHero from "./_components/HomeHero";
import HowWeWork from "./_components/HowWeWork";
import LatestThinking from "./_components/LatestThinking";
import ParallaxBreak from "./_components/ParallaxBreak";
import ReferBand from "./_components/ReferBand";
import SelectedWork from "./_components/SelectedWork";
import StatsBand from "./_components/StatsBand";
import WhyTeamsStay from "./_components/WhyTeamsStay";

export const metadata: Metadata = {
  title: "S-Sense Media - Branding, marketing and web, one team",
  description:
    "S-Sense Media is a creative and marketing agency. Branding, campaigns and websites from one team - 120+ projects for brands across India.",
  alternates: {
    canonical: "/",
  },
  openGraph: openGraphPage({
    title: "S-Sense Media - Branding, marketing and web, one team",
    description:
      "S-Sense Media is a creative and digital marketing agency. Branding, campaigns and websites from one team - 120+ projects for brands across India.",
    url: "/",
    type: "website",
  }),
  twitter: twitterPage({
    title: "S-Sense Media - Branding, marketing and web, one team",
    description:
      "S-Sense Media is a creative and digital marketing agency. Branding, campaigns and websites from one team - 120+ projects for brands across India.",
  }),
};

export default function Home() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "@id": "https://www.s-sensemedia.com/#localbusiness",
      name: "S-Sense Media",
      url: "https://www.s-sensemedia.com/",
      telephone: "+91-9588667449",
      address: {
        "@type": "PostalAddress",
        streetAddress:
          "Office No. 100A, 1st Floor, Empire Industrial Centrum, A-4 Rashtrakuta, Near Lotus Lake",
        addressLocality: "Ambernath",
        postalCode: "421503",
        addressCountry: "IN",
      },
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "09:00",
        closes: "19:00",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "S-Sense Media",
      url: "https://www.s-sensemedia.com/",
      logo: "",
    },
    {
      "@context": "https://schema.org/",
      "@type": "WebSite",
      name: "S-Sense Media",
      url: "https://www.s-sensemedia.com/",
      potentialAction: {
        "@type": "SearchAction",
        target: "{search_term_string}",
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "How Quickly Will You Reply?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Messages get a reply within hours, Monday to Saturday. If it's urgent, calling is the fastest way to reach us.",
          },
        },
        {
          "@type": "Question",
          name: "Do you work with brands outside Mumbai?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes – S-Sense Media, a Best Digital Marketing Agency in Mumbai, works remotely with clients across India. Calls, shared boards and weekly check-ins keep everyone in the loop, and we're happy to meet in person whenever they require.",
          },
        },
        {
          "@type": "Question",
          name: "What does a typical project cost?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It depends on scope, timeline and how much of the work we're taking on. Tell us what you need in the form and we'll send a clear quote after a short call - that first conversation is free.",
          },
        },
        {
          "@type": "Question",
          name: "How long does a project take?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A focused piece like a campaign or landing page can take a couple of weeks; bigger builds like a full brand or website usually run longer. We'll share a realistic timeline before anything starts.",
          },
        },
        {
          "@type": "Question",
          name: "What do you actually handle?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Branding and design, social media, performance marketing, SEO, video editing, and websites - from strategy to the pixels. If something falls outside what we do well, we'll say so.",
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
      <HomeHero />
      <CrossedRibbons />
      <StatsBand />
      <SelectedWork />
      <WhyTeamsStay />
      <HowWeWork />
      <ParallaxBreak />
      <CommonQuestions />
      <ClientVoice />
      <ConsultBooking />
      <ReferBand />
      <HiringTeaser />
      {/* LatestThinking reads the blog DB — stream it so `/` stays static. */}
      <Suspense fallback={<LatestThinkingSkeleton />}>
        <LatestThinking />
      </Suspense>
      <CtaBand
        // decor
        heading="Ready to start something?"
        description="Tell us where you want to take the brand - we'll tell you how we'd get there. The first conversation is free."
        primary={{ label: "Send us a message", href: "/contact-us" }}
        secondary={{
          label: "See our case studies",
          href: "/portfolio",
        }}
      />
    </>
  );
}

/** Height-matched placeholder while LatestThinking streams in. */
function LatestThinkingSkeleton() {
  return (
    <section
      className="relative border-t py-16 md:px-10 md:py-20"
      aria-hidden="true"
    >
      <div className="mx-auto max-w-6xl px-4">
        <div className="h-8 w-56 animate-pulse rounded bg-border" />
        <ul className="mt-10 space-y-6">
          {[0, 1, 2].map((i) => (
            <li key={i} className="border-t border-border pt-4">
              <div className="h-4 w-32 animate-pulse rounded bg-border" />
              <div className="mt-3 h-6 w-2/3 animate-pulse rounded bg-border" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
