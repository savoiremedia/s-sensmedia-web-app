import type { Metadata } from "next";
import CrossedRibbons from "@/components/CrossedRibbons";
import { openGraphPage, twitterPage } from "../../_lib/meta";
import CtaBand from "@/components/CtaBand";
import Benefits from "./_components/Benefits";
import CareersHero from "./_components/CareersHero";
import MeetTeam from "./_components/MeetTeam";
import OpenPositions from "./_components/OpenPositions";

export const metadata: Metadata = {
  title: "Careers - S-Sense Media",
  description:
    "Join S-Sense Media - explore open roles in digital marketing, design and development, and apply in minutes.",
  openGraph: openGraphPage({
    title: "Careers - S-Sense Media",
    description:
      "Join S-Sense Media - explore open roles in digital marketing, design and development, and apply in minutes.",
    url: "/work-with-us/careers",
    type: "website",
  }),
  twitter: twitterPage({
    title: "Careers - S-Sense Media",
    description:
      "Join S-Sense Media - explore open roles in digital marketing, design and development, and apply in minutes.",
  }),
};

export default function Careers() {
  return (
    <>
      <CareersHero />
      <OpenPositions />

      <CrossedRibbons
        words={[
          "Grow with us",
          "Real ownership",
          "Ship real work",
          "Mumbai studio",
          "Learn by doing",
          "Join loud ideas",
        ]}
      />

      <MeetTeam />

      <Benefits />

      <CtaBand
        heading="Know someone who’d be perfect?"
        description="Referrals are the best hires we make. Send a brand or a friend our way and earn 15% of their first project."
        primary={{ label: "Refer & earn", href: "/work-with-us/refer-&-earn" }}
        secondary={{
          label: "Meet the team",
          href: "/work-with-us/meet-the-team",
        }}
      />
    </>
  );
}
