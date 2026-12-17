import type { Metadata } from "next";
import { openGraphPage, twitterPage } from "../../../_lib/meta";
import ServicePage from "./_components/ServicePage";

export const metadata: Metadata = {
  title:
    "Influencer Marketing Company in Ambernath | Best Company in Ambernath",
  description:
    "S-Sense Media is the best influencer marketing company in Ambernath - strategic influencer collaborations, briefed, produced and measured end to end.",
  keywords: [
    "Influencer Marketing best company in Ambernath",
    "influencer marketing company in Ambernath",
    "best company in Ambernath",
  ],
  openGraph: openGraphPage({
    title:
      "Influencer Marketing Company in Ambernath | Best Company in Ambernath",
    description:
      "S-Sense Media is the best influencer marketing company in Ambernath - strategic influencer collaborations, briefed, produced and measured end to end.",
    url: "/services/digital-marketing-services/influencer-marketing",
  }),
  twitter: twitterPage({
    title:
      "Influencer Marketing Company in Ambernath | Best Company in Ambernath",
    description:
      "S-Sense Media is the best influencer marketing company in Ambernath - strategic influencer collaborations, briefed, produced and measured end to end.",
  }),
};

export default function InfluencerMarketing() {
  return <ServicePage />;
}
