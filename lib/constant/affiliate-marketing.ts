
export const PARTNER_IMAGE = {
  src: "https://images.unsplash.com/photo-1609921141835-710b7fa6e438?auto=format&fit=crop&w=1200&q=75",
  alt: "A hand holding a phone showing earnings and performance charts",
};

export const REFERRAL_LINK = {
  example: "youraudience.in",
  parameter: "/?ref=",
  slug: "you",
  caption:
    "Every sale that comes through your unique referral link earns you a commission - tracked in real time.",
};

export const CATEGORIES: string[] = [
  "Tech",
  "Finance",
  "Fashion",
  "Lifestyle",
  "And more+",
];

export type ProgrammeItem = {
  title: string;
  description: string;
};

export const PROGRAMME: ProgrammeItem[] = [
  {
    title: "Competitive commissions",
    description:
      "A premium payout for every qualified lead or sale that comes through your link.",
  },
  {
    title: "Real-time tracking & reporting",
    description:
      "Sophisticated tracking tools and thorough reports with real insight into your performance.",
  },
  {
    title: "Committed support team",
    description:
      "Knowledgeable affiliate managers at your service, answering your questions at all times.",
  },
];

export const PERKS: ProgrammeItem[] = [
  {
    title: "Creatives with high conversion rates",
    description:
      "Product feeds, text links and eye-catching banners that slip promotions into your content.",
  },
  {
    title: "Regular programme updates",
    description:
      "New deals, discounts and market trends to keep your audience interested.",
  },
  {
    title: "Exclusive partnership opportunities",
    description:
      "Additional incentives and benefits, unlocked by your performance.",
  },
];

export type Reason = {
  title: string;
  description: string;
};

export const WHY_AFFILIATE: Reason[] = [
  {
    title: "Expand your reach",
    description:
      "Ride the influence of established brands to reach a larger audience, without large marketing spend.",
  },
  {
    title: "Drive focused traffic",
    description:
      "Highly qualified prospects who are genuinely interested in what you're promoting.",
  },
  {
    title: "Economical marketing",
    description:
      "Pay only for successful conversions - lower financial risk, higher return.",
  },
  {
    title: "Increase brand recognition",
    description:
      "Position yourself as a reliable authority in your industry while you earn.",
  },
];
