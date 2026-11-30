import type { Metadata } from "next";
import { openGraphPage, twitterPage } from "../../../_lib/meta";
import BusinessServiceHero from "@/app/(website)/_components/BusinesssServiceHero";
import CrossedRibbons from "@/components/CrossedRibbons";
import CtaBand from "@/components/CtaBand";
import RelatedServices from "@/components/RelatedServices";
import { RIBBON_WORDS } from "@/lib/constant/social-media-optimization";
import ContentCalendar from "./_components/ContentCalendar";
import SmoOutcomes from "./_components/SmoOutcomes";
import WhyChooseSmo from "./_components/WhyChooseSmo";

export const metadata: Metadata = {
  title:
    "Social Media Optimization Company in Ambernath | Best Company in Ambernath",
  description:
    "S-Sense Media is the best social media optimization company in Ambernath - SMO that grows your reach, engagement and conversions with data-driven optimization.",
  keywords: [
    "Social Media Optimization best company in Ambernath",
    "social media optimization company in Ambernath",
    "best company in Ambernath",
  ],
  openGraph: openGraphPage({
    title:
      "Social Media Optimization Company in Ambernath | Best Company in Ambernath",
    description:
      "S-Sense Media is the best social media optimization company in Ambernath - SMO that grows your reach, engagement and conversions with data-driven optimization.",
    url: "/services/digital-marketing-services/social-media-optimization",
  }),
  twitter: twitterPage({
    title:
      "Social Media Optimization Company in Ambernath | Best Company in Ambernath",
    description:
      "S-Sense Media is the best social media optimization company in Ambernath - SMO that grows your reach, engagement and conversions with data-driven optimization.",
  }),
};

export default function SocialMediaOptimization() {
  return (
    <>
      <BusinessServiceHero
        title="Grow reach with social media optimization."
        description="Grow with the social media optimization best company in Ambernath. A strong social media presence is essential, not an extravagance. We navigate the changing landscape with data-driven optimization - so your reach keeps growing."
        primaryText="Get a free audit"
        primaryLink="/contact-us"
        secondaryText="See our case studies"
        secondaryLink="/portfolio/"
      />
      <ContentCalendar />
      <WhyChooseSmo />
      <CrossedRibbons
        words={RIBBON_WORDS}
        className="border-t bg-white py-12 md:py-16"
      />
      <SmoOutcomes />
      <RelatedServices
        current="/services/digital-marketing-services/social-media-optimization"
        group={{
          prefix: "/services/digital-marketing-services/",
          label: "Other digital marketing services",
        }}
      />
      <CtaBand
        heading="Ready to make every week count?"
        description="Tell us what you're posting today - we'll tell you what we'd schedule instead. The first conversation is free. Grow with Ambernath's best company for social media optimization."
        primary={{ label: "Get a free audit", href: "/contact-us" }}
      />
    </>
  );
}
