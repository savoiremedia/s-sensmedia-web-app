import type { Metadata } from "next";
import HowItWorks from "./_components/HowItWorks";
import ReferHero from "./_components/ReferHero";
import ReferralForm from "./_components/ReferralForm";

export const metadata: Metadata = {
  title: "Refer & Earn - S-Sense Media",
  description:
    "Know a brand that needs better marketing? Refer them to S-Sense Media and earn 15% of their first project.",
};

export default function ReferAndEarn() {
  return (
    <>
      <ReferHero />
      <HowItWorks />
      <ReferralForm />
    </>
  );
}
