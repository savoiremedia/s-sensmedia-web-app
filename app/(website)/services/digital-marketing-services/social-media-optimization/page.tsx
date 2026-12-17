import type { Metadata } from "next";
import { openGraphPage, twitterPage } from "../../../_lib/meta";
import ServicePage from "./_components/ServicePage";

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
  return <ServicePage />;
}
