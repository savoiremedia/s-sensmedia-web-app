
export const CREATOR_IMAGE = {
  src: "https://images.unsplash.com/photo-1639591311409-d6499c0784bc?auto=format&fit=crop&w=900&q=75",
  alt: "Hands filming a live performance on a phone",
};

export const MATCH = {
  left: "Your brand",
  right: "The right audience",
  overlap: "The right creator",
  caption:
    "Strategic matching: we select the ideal collaboration based on your brand, audience and goals - not just an introduction.",
};

export const NETWORK_CATEGORIES: string[] = [
  "Beauty",
  "Fashion",
  "Tech",
  "Fitness",
  "Food",
  "Lifestyle",
  "Finance",
  "Travel",
];

export type Step = {
  number: string;
  title: string;
  description: string;
};

export const STEPS: Step[] = [
  {
    number: "01",
    title: "Match",
    description:
      "The right creator is selected for your brand, target market and business goals.",
  },
  {
    number: "02",
    title: "Brief",
    description:
      "A clear brief keeps the influencer's voice and your story pointing the same way.",
  },
  {
    number: "03",
    title: "Create",
    description:
      "Real, excellent content produced together with you and the influencer.",
  },
  {
    number: "04",
    title: "Measure",
    description:
      "Performance analysed and reported, so every campaign learns from the last.",
  },
];

export type Reason = {
  title: string;
  description: string;
};

export const WHY_CHOOSE: Reason[] = [
  {
    title: "Data-driven method",
    description:
      "We go past superficial measurements - data insights gauge campaign success and fine-tune tactics for optimal effect.",
  },
  {
    title: "Communication & transparency",
    description:
      "Direct access to your dedicated account manager and regular progress reports, throughout the campaign.",
  },
  {
    title: "Diverse influencers",
    description:
      "A broad network across industries and platforms - the ideal voice to connect with your intended audience.",
  },
];

export type ServiceItem = {
  title: string;
  description: string;
};

export const DELIVERABLES: ServiceItem[] = [
  {
    title: "Campaign creation & execution",
    description:
      "Strategy, influencer identification, content and analysis - handled, so you can focus on your business.",
  },
  {
    title: "Content creation and management",
    description:
      "Authentic content that tells your brand's story and appeals to your target audience.",
  },
  {
    title: "Enhanced sales and brand recognition",
    description:
      "Campaigns that raise both - growth with strong customer retention.",
  },
  {
    title: "Measurable outcomes",
    description:
      "Comprehensive analytics to monitor performance and show a return on investment.",
  },
];
