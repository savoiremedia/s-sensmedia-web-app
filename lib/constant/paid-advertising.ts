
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
};

export const CHANNELS: ChannelRow[] = [
  {
    channel: "Google Search",
    format: "Search ads",
    bestFor: "Capturing people already looking for what you sell",
  },
  {
    channel: "Facebook & Instagram",
    format: "Social ads",
    bestFor: "Building demand with precise audience targeting",
  },
  {
    channel: "YouTube",
    format: "Video ads",
    bestFor: "Storytelling that earns attention before the pitch",
  },
  {
    channel: "Native & display",
    format: "Native units",
    bestFor: "Reaching readers across the web without interrupting them",
  },
  {
    channel: "And more",
    format: "Whatever fits",
    bestFor: "The mix your audience actually pays attention to",
  },
];

export type Reason = {
  title: string;
  description: string;
};

export const CLAIMS: Reason[] = [
  {
    title: "Team with experience",
    description:
      "Seasoned advertising specialists with a successful track record, keeping up with the newest trends so your ads stay optimized for maximum impact.",
  },
  {
    title: "Transparent reporting",
    description:
      "Candid dialogue and openness - real-time data and insights show the precise performance of your efforts.",
  },
  {
    title: "Measurable outcomes",
    description:
      "Quantifiable results that support your goals, whether they involve leads, sales or website traffic.",
  },
];

export type ServiceItem = {
  title: string;
  description: string;
};

export const DELIVERABLES: ServiceItem[] = [
  {
    title: "Complete campaign management",
    description:
      "Strategy, ad design, optimization and reporting - handled, so you can run your business.",
  },
  {
    title: "Multi-channel approach",
    description:
      "Social media, search engines, native advertising and more, wherever your audience is.",
  },
  {
    title: "Targeted audience selection",
    description:
      "Advanced targeting tools make sure the right people see your ads at the right moment.",
  },
  {
    title: "Creative ad design",
    description:
      "Captivating ad language that speaks to your market and motivates action.",
  },
  {
    title: "Frequent testing and optimization",
    description:
      "Campaigns continuously tracked and tweaked so they operate at their best.",
  },
];
