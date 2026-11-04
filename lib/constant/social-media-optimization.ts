export const PLANNING_IMAGE = {
  src: "https://images.unsplash.com/photo-1603145733146-ae562a55031e?auto=format&fit=crop&w=900&q=75",
  alt: "A phone showing social media apps beside a coffee on a wooden table",
};

export const CALENDAR_DAYS: string[] = [
  "Mon",
  "Tue",
  "Wed",
  "Thu",
  "Fri",
  "Sat",
  "Sun",
];

export type CalendarCell = {
  day: string;
  items: string[];
};

export const SAMPLE_WEEK: CalendarCell[] = [
  { day: "Mon", items: ["Reel"] },
  { day: "Tue", items: ["Post"] },
  { day: "Wed", items: ["Story", "Reel"] },
  { day: "Thu", items: ["Carousel"] },
  { day: "Fri", items: ["Post", "Story"] },
  { day: "Sat", items: ["Reel"] },
  { day: "Sun", items: ["Story"] },
];

export type Reason = {
  title: string;
  description: string;
  /** decorative lift chip shown on the checklist row */
  lift: string;
};

export const WHY_CHOOSE: Reason[] = [
  {
    title: "Creating Engaging Material",
    description:
      "Content that draws readers in, sparks conversations, and encourages interaction - supported by a content calendar that ensures consistency.",
    lift: "+42% reach",
  },
  {
    title: "Superb Community Management",
    description:
      "We don't just publish and move on - we actively manage your communities to build meaningful relationships, strengthen engagement, and foster brand loyalty.",
    lift: "+3.4x replies",
  },
  {
    title: "Performance Tracking and Reporting",
    description:
      "Clear, comprehensive reports provide actionable insights into your performance, helping us refine strategies and continuously improve results.",
    lift: "weekly reports",
  },
  {
    title: "Social Media Strategy",
    description:
      "We develop tailored social media strategies aligned with your brand goals and target audience to maximize engagement, reach, and business growth.",
    lift: "90-day plan",
  },
];

export type Outcome = {
  title: string;
  description: string;
  /** decorative CountUp metric on the sticker */
  metric: string;
  /** react-icons key resolved in the component */
  icon: "hashtag" | "heart" | "chart" | "sync";
};

export const OUTCOMES: Outcome[] = [
  {
    title: "Enhanced brand recognition & exposure",
    description:
      "An expanded customer base, with your brand firmly established across social channels.",
    metric: "2.8x",
    icon: "hashtag",
  },
  {
    title: "Enhanced interaction & engagement",
    description:
      "A devoted following built around deep dialogues and real connections.",
    metric: "46%",
    icon: "heart",
  },
  {
    title: "Increased website traffic and conversions",
    description:
      "Targeted traffic that turns one-time visitors into devoted followers.",
    metric: "1.9k",
    icon: "chart",
  },
  {
    title: "Measurable outcomes & ROI",
    description:
      "Progress monitored through in-depth reports, adjusted for continued growth.",
    metric: "5.1x",
    icon: "sync",
  },
];

/** CrossedRibbons words between the checklist and sticker sheet */
export const RIBBON_WORDS: string[] = [
  "Optimize",
  "Schedule",
  "Measure",
  "Repeat",
];
