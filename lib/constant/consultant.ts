
export const CONSULTATION_CALENDLY_URL =
  "https://calendly.com/tools-ssense/30min";

export const CONSULTANT_PORTRAIT = {
  src: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=900&q=75",
  alt: "A consultant in a suit standing by tall office windows",
};

export const BOOKING_IMAGE = {
  src: "https://images.unsplash.com/photo-1573497491208-6b1acb260507?auto=format&fit=crop&w=1200&q=75",
  alt: "Two people talking across a small table by a window",
};

export const CONSULTATION_NOTE =
  "No pitch deck - just questions. We'll talk through where your business is today and what we'd do about it. The first conversation is free.";

export type Reason = {
  title: string;
  description: string;
};

export const WHY_CHOOSE: Reason[] = [
  {
    title: "Strategic expertise",
    description:
      "A team with a proven track record, deep enough in the media ecosystem to know what actually moves the needle for your business.",
  },
  {
    title: "Data-driven strategy",
    description:
      "Cutting-edge analytics to understand your target market, then tactics built to appeal to exactly them.",
  },
  {
    title: "Creative spark",
    description:
      "We don't just follow trends, we set them - inventive work that makes sure your brand stands out.",
  },
  {
    title: "Collaborative spirit",
    description:
      "Long-term relationships over one-off projects: we work close to your vision and turn it into measurable results.",
  },
];

export type Deliverable = {
  title: string;
  description: string;
};

export const DELIVERABLES: Deliverable[] = [
  {
    title: "Comprehensive consultation",
    description:
      "We take the time to understand your business goals, target market and budget - then draw up a plan built to hit them.",
  },
  {
    title: "Multi-channel approach",
    description:
      "Social media, digital advertising, content marketing and PR - the mix that actually reaches your audience.",
  },
  {
    title: "Continuous support",
    description:
      "The first consultation isn't the end of it: ongoing guidance and support to keep you moving long-term.",
  },
];
