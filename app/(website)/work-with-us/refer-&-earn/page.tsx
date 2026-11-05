import type { Metadata } from "next";
import HowItWorks from "./_components/HowItWorks";
import ReferHero from "./_components/ReferHero";
import ReferralForm from "./_components/ReferralForm";

export const metadata: Metadata = {
  title: "Refer & Earn Program in Ambernath | Best Company in Ambernath",
  description:
    "Refer a brand to S-Sense Media, the best company in Ambernath, and earn 10% of their first project. Know a brand that needs better marketing? Refer them and earn your cut at kickoff.",
  keywords: [
    "Refer & Earn best company in Ambernath",
    "refer and earn program in Ambernath",
    "best company in Ambernath",
    "referral program Ambernath",
  ],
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
