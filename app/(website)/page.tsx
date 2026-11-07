import type { Metadata } from "next";
import CrossedRibbons from "@/components/CrossedRibbons";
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
      <LatestThinking />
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
