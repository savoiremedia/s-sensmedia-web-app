export const POSITIONING = {
  statement: "We don't simply shoot advertisements everywhere.",
  support:
    "Comprehensive research and analytics understand your audience, shape messaging that resonates, and place your ads on the most relevant platforms.",
};

export const AD_PREVIEW = {
  image: {
    src: "https://images.unsplash.com/photo-1434626881859-194d67b2b86f?auto=format&fit=crop&w=1200&q=75",
    alt: "A tablet and printed performance charts spread on a desk",
  },
  brand: "Your brand",
  headline: "Reach the people already looking for you",
  body: "Targeted campaigns, measured to the last rupee.",
  cta: "Get free trial",
};

export type ChannelRow = {
  channel: string;
  format: string;
  bestFor: string;
  monogram: string;
  bid: string;
  unit: string;
  fit: number;
  status: string;
};

export const CHANNELS: ChannelRow[] = [
  {
    channel: "Google Search",
    format: "Search ads",
    bestFor: "Capturing people already looking for what you sell",
    monogram: "G",
    bid: "₹12.40",
    unit: "CPC",
    fit: 92,
    status: "Live",
  },
  {
    channel: "Facebook & Instagram",
    format: "Social ads",
    bestFor: "Building demand with precise audience targeting",
    monogram: "f",
    bid: "₹8.10",
    unit: "CPM",
    fit: 86,
    status: "Live",
  },
  {
    channel: "Instagram",
    format: "Social ads",
    bestFor: "Visual storytelling and influencer partnerships",
    monogram: "I",
    bid: "₹7.50",
    unit: "CPM",
    fit: 88,
    status: "Live",
  },
  {
    channel: "YouTube",
    format: "Video ads",
    bestFor: "Storytelling that earns attention before the pitch",
    monogram: "▶",
    bid: "₹4.75",
    unit: "CPV",
    fit: 74,
    status: "Testing",
  },
  {
    channel: "Native & display",
    format: "Native units",
    bestFor: "Reaching readers across the web without interrupting them",
    monogram: "N",
    bid: "₹6.20",
    unit: "CPM",
    fit: 68,
    status: "Testing",
  },
  {
    channel: "And more",
    format: "Whatever fits",
    bestFor: "The mix your audience actually pays attention to",
    monogram: "+",
    bid: "₹9.90",
    unit: "CPM",
    fit: 80,
    status: "Queued",
  },
];

export type Reason = {
  title: string;
  description: string;
  status: string;
  kpi: string;
  delta: string;
};

export const CLAIMS: Reason[] = [
  {
    title: "Team with experience",
    description:
      "Seasoned advertising specialists with a successful track record, keeping up with the newest trends so your ads stay optimized for maximum impact.",
    status: "Optimised",
    kpi: "24/7",
    delta: "campaign monitoring",
  },
  {
    title: "Transparent reporting",
    description:
      "Candid dialogue and openness - real-time data and insights show the precise performance of your efforts.",
    status: "Reporting",
    kpi: "+38%",
    delta: "avg. CTR lift",
  },
  {
    title: "Measurable outcomes",
    description:
      "Quantifiable results that support your goals, whether they involve leads, sales or website traffic.",
    status: "Live",
    kpi: "3×",
    delta: "return on ad spend",
  },
];

export type ServiceItem = {
  title: string;
  description: string;
  /** receipt line SKU */
  sku: string;
  /** receipt category stamp */
  phase: string;
};

export const DELIVERABLES: ServiceItem[] = [
  {
    title: "Complete campaign management",
    description:
      "Strategy, ad design, optimization and reporting - handled, so you can run your business.",
    sku: "PA-01",
    phase: "Managed",
  },
  {
    title: "Multi-channel approach",
    description:
      "Social media, search engines, native advertising and more, wherever your audience is.",
    sku: "PA-02",
    phase: "Planned",
  },
  {
    title: "Targeted audience selection",
    description:
      "Advanced targeting tools make sure the right people see your ads at the right moment.",
    sku: "PA-03",
    phase: "Targeted",
  },
  {
    title: "Creative ad design",
    description:
      "Captivating ad language that speaks to your market and motivates action.",
    sku: "PA-04",
    phase: "Designed",
  },
  {
    title: "Frequent testing and optimization",
    description:
      "Campaigns continuously tracked and tweaked so they operate at their best.",
    sku: "PA-05",
    phase: "Optimising",
  },
];
