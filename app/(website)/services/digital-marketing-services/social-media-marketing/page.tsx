import type { Metadata } from "next";
import { openGraphPage, twitterPage } from "../../../_lib/meta";
import ServicePage from "./_components/ServicePage";

export const metadata: Metadata = {
  title:
    "Social Media Marketing Company in Ambernath | Best Company in Ambernath",
  description:
    "S-Sense Media is the best social media marketing company in Ambernath - a strategically planned social presence that turns followers into brand evangelists.",
  keywords: [
    "Social Media Marketing best company in Ambernath",
    "social media marketing company in Ambernath",
    "best company in Ambernath",
  ],
  openGraph: openGraphPage({
    title:
      "Social Media Marketing Company in Ambernath | Best Company in Ambernath",
    description:
      "S-Sense Media is the best social media marketing company in Ambernath - a strategically planned social presence that turns followers into brand evangelists.",
    url: "/services/digital-marketing-services/social-media-marketing",
  }),
  twitter: twitterPage({
    title:
      "Social Media Marketing Company in Ambernath | Best Company in Ambernath",
    description:
      "S-Sense Media is the best social media marketing company in Ambernath - a strategically planned social presence that turns followers into brand evangelists.",
  }),
};

export default function SocialMediaMarketing() {
  return <ServicePage />;
}
