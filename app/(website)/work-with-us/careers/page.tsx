import type { Metadata } from "next";
import Benefits from "./_components/Benefits";
import CareersHero from "./_components/CareersHero";
import MeetTeam from "./_components/MeetTeam";
import OpenPositions from "./_components/OpenPositions";

export const metadata: Metadata = {
  title: "Careers - S-Sense Media",
  description:
    "Join S-Sense Media - explore open roles in digital marketing, design and development, and apply in minutes.",
};

export default function Careers() {
  return (
    <>
      <CareersHero />
      <MeetTeam />
      <Benefits />

      <OpenPositions />
    </>
  );
}
