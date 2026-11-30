import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import { openGraphPage, twitterPage } from "../../_lib/meta";
import FeaturedLeadership from "./_components/FeaturedLeadership";
import TeamGrid from "./_components/TeamGrid";
import TeamHero from "./_components/TeamHero";

export const metadata: Metadata = {
  title: "Meet the Team - S-Sense Media",
  description:
    "Meet the designers, marketers and builders behind S-Sense Media - a fast-moving creative studio in Mumbai.",
  openGraph: openGraphPage({
    title: "Meet the Team - S-Sense Media",
    description:
      "Meet the designers, marketers and builders behind S-Sense Media - a fast-moving creative studio in Mumbai.",
    url: "/work-with-us/meet-the-team",
    type: "website",
  }),
  twitter: twitterPage({
    title: "Meet the Team - S-Sense Media",
    description:
      "Meet the designers, marketers and builders behind S-Sense Media - a fast-moving creative studio in Mumbai.",
  }),
};

export default function Team() {
  return (
    <>
      <TeamHero />
      <FeaturedLeadership />
      <TeamGrid />
      <CtaBand
        heading=" Want to be part of this?"
        description=" We&rsquo;re often hiring curious, talented people. Take a look at
                what&rsquo;s open right now."
        primary={{
          label: "View open positions",
          href: "/work-with-us/careers",
        }}
      />
    </>
  );
}
