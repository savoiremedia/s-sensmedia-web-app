import type { Metadata } from "next";
import CrossedRibbons from "@/components/CrossedRibbons";
import FeaturedLeadership from "./_components/FeaturedLeadership";
import TeamCta from "./_components/TeamCta";
import TeamGrid from "./_components/TeamGrid";
import TeamHero from "./_components/TeamHero";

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

      <CrossedRibbons
        words={[
          "Designers",
          "Marketers",
          "Builders",
          "Strategists",
          "Storytellers",
          "Mumbai studio",
        ]}
      />

      <TeamGrid />
      <TeamCta />
    </>
  );
}
