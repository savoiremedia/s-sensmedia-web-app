
export const FORMATS: string[] = [
  "Logos",
  "Brochures",
  "Social graphics",
  "Website banners",
  "Ad creatives",
  "Brand films",
  "Product explainers",
  "Reels & shorts",
];

export const WORKSTATION_IMAGE = {
  src: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=1600&q=75",
  alt: "Video and design apps open on a tablet at a workstation",
};

export const TIMELINE_IMAGE = {
  src: "https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?auto=format&fit=crop&w=1800&q=75",
  alt: "A video editing timeline open on a monitor",
};

export type Outcome = {
  title: string;
  description: string;
};

export const WHY_CHOOSE: Outcome[] = [
  {
    title: "Enhanced brand recognition",
    description:
      "A consistent visual system across every channel, so your brand sticks in memory and expands your reach.",
  },
  {
    title: "Deeper engagement",
    description:
      "Content that starts conversations and turns passive followers into a connected community.",
  },
  {
    title: "More traffic and conversions",
    description:
      "Attention that lands on the right pages - designed to turn one-time visitors into regulars.",
  },
  {
    title: "Measurable outcomes",
    description:
      "In-depth reporting on how the creative performs, so every iteration works harder than the last.",
  },
];

export type Deliverable = {
  title: string;
  description: string;
};

export const DELIVERABLES: Deliverable[] = [
  {
    title: "Eye-catching graphic design",
    description:
      "Powerful visuals that tell your brand story - logos, brochures, social graphics and website banners.",
  },
  {
    title: "Appealing video editing",
    description:
      "Raw footage turned into polished, engaging films - for launches, explainers and campaigns.",
  },
  {
    title: "Enhanced brand awareness",
    description:
      "Stand-out visuals that keep you distinct from the competition - and remembered.",
  },
  {
    title: "Deeper connection",
    description:
      "Content that resonates with viewers, building engagement and brand connection.",
  },
];
