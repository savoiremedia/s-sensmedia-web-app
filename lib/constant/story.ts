export const BRAND_NAMES: string[] = [
  "Tharwani Infrastuctures",
  "Dermaglo Clinic",
  "The Mentor Circle",
  "Panache Skin Clinic",
  "Metroescape Reality",
  "The AADI",
  "Dr Mahua Clinic",
  "Hammad Enterprise",
  "Sapna Design Studios",
  "Kedia Soliatire Homes",
  "Nirvana Gardens",
  "Savoire Media",
  "Brisvora",
  "Gher Zoom",
];

export type Reason = {
  title: string;
  description: string;
};

export const WHY_CHOOSE_US: Reason[] = [
  {
    title: "Strategy before creative",
    description:
      "Every engagement starts with the thinking: your market, your offer, where you actually stand. Design and content follow that plan - not a mood board.",
  },
  {
    title: "One team, no handoffs",
    description:
      "Strategy, design, content, editing and performance sit together, so nothing gets diluted passing between agencies.",
  },
  {
    title: "Senior hands on every job",
    description:
      "The people who scope your work are the people who make it, and every big piece still gets reviewed before it ships.",
  },
  {
    title: "Reporting you can actually read",
    description:
      "Plain-language reports: what we spent, what it returned, what we're changing next. No dashboard theatre.",
  },
];

export type ProcessStep = {
  title: string;
  description: string;
};

export const PROCESS_STEPS: ProcessStep[] = [
  {
    title: "Discover",
    description:
      "We start with questions: your market, your customers, what you've tried. You get a clear read on where the opportunity actually is.",
  },
  {
    title: "Build",
    description:
      "Strategy turns into words and pixels - identity, content, campaigns, websites - reviewed with you at every milestone.",
  },
  {
    title: "Launch",
    description:
      "Everything ships against a checklist: tracking, speed, QA. We go live when it's ready, not when it's convenient.",
  },
  {
    title: "Grow",
    description:
      "Once it's live we watch the numbers, double down on what works and cut what doesn't - every week, not every quarter.",
  },
];

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "S-Sense Media has been helpful in improving our online presence. Their team understands business requirements and provides professional SEO, social media marketing and digital advertising services. A good choice for businesses looking for the best digital marketing agency in Ambernath.",
    name: "Rhea Kapoor",
    role: "Marketing Head, Orbital Retail",
  },
  {
    quote:
      "We had a positive experience working with S-Sense Media. Their team provided excellent support with website development, Google Ads and online marketing strategies. They are a professional digital marketing company in Ambernath with a customer-focused approach.",
    name: "Daniel Fernandes",
    role: "Founder, Kite Coffee",
  },
  {
    quote:
      "S-Sense Media has a creative and professional approach to digital marketing. Their team understands our requirements and provides support with search engine optimization, content strategy and online brand visibility. A good option for businesses looking for SEO services in Ambernath/Badlapur.",
    name: "Ayesha Qureshi",
    role: "Creative Director, Meraki Studios",
  },
];

export const STORY_PARAGRAPHS: string[] = [
  "S-Sense Media began as a two-person studio in Ambernath, taking the small jobs bigger agencies passed on - a logo here, a campaign there. The work travelled faster than the team could grow, and the only way to keep up was to do it properly: strategy first, craft always.",
  "Today a full team of designers, marketers, video editors and developers runs branding, social, performance and web for brands across India. The setup hasn't changed - senior hands on every project, honest reporting, and work we'd happily sign our own name to.",
];

export type StoryStat = {
  value: string;
  label: string;
};

export const STORY_STATS: StoryStat[] = [
  { value: "5+", label: "Years in business" },
  { value: "100+", label: "Brands served" },
  { value: "120+", label: "Projects delivered" },
  { value: "25+", label: "Team members" },
];

export type FounderStory = {
  initial: string;
  name: string;
  role: string;
  paragraphs: string[];
};

export const FOUNDER_STORY: FounderStory = {
  initial: "P",
  name: "Pratham Pandey",
  role: "Founder & CEO",
  paragraphs: [
    "I started S-Sense because the brands I worked with kept getting the same diet: pretty decks, vague reports, and invoices from three different agencies who never spoke to each other. There had to be a better way to run this.",
    "So we built one team that thinks, designs, ships and measures together. I still review the first draft of every big campaign that leaves the studio - not because the team can't, but because this name on the door means something to me.",
  ],
};

export type Pillar = {
  statement: string;
  detail: string;
};

export const MISSION: Pillar = {
  statement: "Help ambitious brands punch above their weight online.",
  detail:
    "Strategy, creative and performance under one roof, so nothing gets lost in the handoffs - one team from the first idea to the monthly report.",
};

export const VISION: Pillar = {
  statement:
    "To be the first name Indian brands reach for when the work has to perform.",
  detail:
    "Growing with a roster of clients we're proud to name, one honest result at a time.",
};
