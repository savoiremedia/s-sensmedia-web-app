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
  return (
    <>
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
