
export const STORE_IMAGE = {
  src: "https://images.unsplash.com/photo-1627719172038-611c725920bc?auto=format&fit=crop&w=1600&q=75",
  alt: "A laptop showing an e-commerce order and revenue dashboard",
};

export const REVEAL_IMAGE = {
  src: "https://images.unsplash.com/photo-1617802690658-1173a812650d?auto=format&fit=crop&w=1200&q=75",  alt: "A mixed reality headset showing e-commerce product selection",
};

export type FunnelStage = {
  number: string;
  title: string;
  description: string;
};

export const FUNNEL: FunnelStage[] = [
  {
    number: "01",
    title: "Reach",
    description:
      "Higher brand visibility and awareness - attract new customers and position your company as an innovator in your field.",
  },
  {
    number: "02",
    title: "Engage",
    description:
      "Deeper engagement and better brand storytelling - closer ties that cultivate loyalty and trust, told in a tale that makes you stand out.",
  },
  {
    number: "03",
    title: "Convert",
    description:
      "Website traffic and conversions - qualified leads brought in and turned into buyers who purchase online.",
  },
  {
    number: "04",
    title: "Improve",
    description:
      "Continuous optimization - campaigns watched and corrected so they stay as successful as possible.",
  },
];

export type Reason = {
  title: string;
  description: string;
};


export const WHY_SELECT: Reason[] = [
  {
    title: "Data-driven strategies",
    description:
      "Tailored campaigns built on data that connect with your target market and increase conversions.",
  },
  {
    title: "Experienced team",
    description:
      "E-commerce specialists whose knowledge and experience maximize your online visibility.",
  },
  {
    title: "Comprehensive approach",
    description:
      "Everything from conversion optimization to brand storytelling - going beyond just advertising.",
  },
  {
    title: "Measurable results",
    description:
      "Campaign effectiveness monitored and assessed, with clear reporting and practical advice.",
  },
];


export const ROI_FEATURE = {
  title: "ROI is our main priority",
  description:
    "We are driven to provide your company with a profitable return on investment - every campaign is judged by it.",
};
