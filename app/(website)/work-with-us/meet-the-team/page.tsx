import type { Metadata } from "next";
import FeaturedLeadership from "./_components/FeaturedLeadership";
import TeamGrid from "./_components/TeamGrid";
import TeamHero from "./_components/TeamHero";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Meet the Team - S-Sense Media",
  description:
    "Meet the designers, marketers and builders behind S-Sense Media - a fast-moving creative studio in Mumbai.",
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
