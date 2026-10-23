
export const COMMISSION_RATE = 0.15;
export const COMMISSION_LABEL = "15%";

export const REFERRAL_EMAIL = "info@s-sensemedia.com";

export type ReferralStep = {
  title: string;
  description: string;
};

export const REFERRAL_STEPS: ReferralStep[] = [
  {
    title: "You send the referral",
    description:
      "Tell us who they are and how to reach them. It takes a minute - no forms in triplicate.",
  },
  {
    title: "We take it from there",
    description:
      "We get in touch, scope the work and sign them up. You don't have to sell anything.",
  },
  {
    title: "You get paid",
    description: `Earn ${COMMISSION_LABEL} of their first project, paid out once the work kicks off.`,
  },
];

export const REFERRAL_RULES: string[] = [
  "Commission applies to a client's first project only.",
  "One referrer per client - whoever we hear from first gets it.",
  "Payout within 15 days of the project kickoff.",
  "Self-referrals and existing clients don't qualify.",
];

export const SERVICE_OPTIONS = [
  "Branding & design",
  "Social media marketing",
  "Website & development",
  "SEO & performance marketing",
  "Not sure yet - they'll tell us",
];
