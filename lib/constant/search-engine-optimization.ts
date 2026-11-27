export const SEO_QUERY = "best running shoes for flat feet";

export const SEO_RESULT_IMAGE = {
  src: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=600&q=75",
  alt: "A notebook and laptop on a desk during a writing session",
};

export type SerpRow = {
  position: number;
  displayUrl: string;
  headline: string;
  description: string;
  isClient?: boolean;
};

export const SERP_ROWS: SerpRow[] = [
  {
    position: 1,
    displayUrl: "yourbrand.in › guides › flat-feet",
    headline: "Running shoes for flat feet - a fit guide that actually helps",
    description:
      "How to read your own gait, five shapes that work, and what to ignore on the box. Written by people who fit shoes daily.",
    isClient: true,
  },
  {
    position: 2,
    displayUrl: "shoemagazine.example › reviews",
    headline: "The best running shoes of 2026, tested",
    description: "Twelve pairs, six weeks, one very tired editor.",
  },
  {
    position: 3,
    displayUrl: "marketplace.example › sports",
    headline: "Sports shoes - millions of listings",
    description: "Buy and sell almost anything.",
  },
];

export type ClimbStep = {
  month: string;
  position: string;
  note: string;
};

export const RANK_CLIMB: ClimbStep[] = [
  { month: "Month 1", position: "42", note: "Audited, and barely indexed" },
  { month: "Month 3", position: "18", note: "Technical fixes have landed" },
  { month: "Month 5", position: "7", note: "Content on real search terms" },
  {
    month: "Month 8",
    position: "1",
    note: "Compounding - and cheaper than ads",
  },
];

export type Outcome = {
  title: string;
  description: string;
  image: { src: string; alt: string };
};

export const OUTCOMES: Outcome[] = [
  {
    title: "Dominate the search results",
    description:
      "Increase your exposure and organic traffic by being found by your target audience when they look up the phrases that matter.",
    image: {
      src: "https://images.unsplash.com/photo-1586125674857-4eb86880905d?auto=format&fit=crop&w=900&q=75",
      alt: "A computer screen showing a Google search",
    },
  },
  {
    title: "Establish authority for your brand",
    description:
      "Build a reputation in your field as a source worth citing - which is what earns trust, and trust is what earns loyal customers.",
    image: {
      src: "https://images.unsplash.com/photo-1477013743164-ffc3a5e556da?auto=format&fit=crop&w=900&q=75",
      alt: "A smartphone showing the Google site",
    },
  },
  {
    title: "Transform website traffic into clients",
    description:
      "Maximise your return by turning visitors into leads and revenue-generating customers, not just a line on a chart.",
    image: {
      src: "https://images.unsplash.com/photo-1633307057722-a4740ba0c5d0?auto=format&fit=crop&w=900&q=75",
      alt: "A computer screen showing a line graph",
    },
  },
];

export type ServiceItem = { name: string; detail: string };

export type ServiceGroup = {
  title: string;
  blurb: string;
  items: ServiceItem[];
};

export const SERVICE_GROUPS: ServiceGroup[] = [
  {
    title: "On-page optimisation",
    blurb: "The work that happens on the site itself.",
    items: [
      {
        name: "Research and analyse phrases",
        detail:
          "We study the terms your audience uses, then adjust your content to match them.",
      },
      {
        name: "Meta titles and descriptions",
        detail:
          "Titles and descriptions written to earn the click once you appear.",
      },
      {
        name: "Image optimisation",
        detail:
          "Proper alt tags and sensible file handling, so search engines can see your images too.",
      },
      {
        name: "Technical SEO",
        detail:
          "Crawlable, working, quick - the groundwork everything else depends on.",
      },
    ],
  },
  {
    title: "Off-page optimisation",
    blurb: "What the rest of the web says about you.",
    items: [
      {
        name: "Building high-quality backlinks",
        detail:
          "Links from trustworthy sites, which raises both rating and credibility.",
      },
      {
        name: "Strategic social media marketing",
        detail:
          "Using social reach to bring traffic and recognition back to the business.",
      },
      {
        name: "Local SEO optimisation",
        detail:
          "If you have a physical location, we make sure local searches find you before the competitor down the road.",
      },
    ],
  },
  {
    title: "Content writing & marketing",
    blurb: "The reason anyone would link to you in the first place.",
    items: [
      {
        name: "Engaging blog posts",
        detail:
          "Well-written, optimised posts that inform and persuade rather than pad a calendar.",
      },
      {
        name: "Strategic guest blogging",
        detail:
          "Publishing on sites your audience already reads, to widen reach and awareness.",
      },
      {
        name: "Engaging video content",
        detail:
          "Video that strengthens the connection with your audience and supports search performance.",
      },
    ],
  },
];

export type CompareRow = {
  dimension: string;
  paid: string;
  organic: string;
};

export const PAID_VS_ORGANIC: CompareRow[] = [
  {
    dimension: "First result",
    paid: "Same day, once the account is live",
    organic: "Weeks to months - nothing about ranking is instant",
  },
  {
    dimension: "Cost shape",
    paid: "Every click is billed, forever",
    organic: "You invest in the work; the traffic stops billing you",
  },
  {
    dimension: "When budget stops",
    paid: "Visibility stops with it",
    organic: "The page keeps earning visits",
  },
  {
    dimension: "What you build",
    paid: "A campaign asset you rent from the platform",
    organic: "Pages and authority you own outright",
  },
  {
    dimension: "Best used for",
    paid: "Launches, offers, seasonal demand",
    organic: "The queries that describe your business every week",
  },
];

export type Extra = { title: string; detail: string };

export const BEYOND_BASES: Extra[] = [
  {
    title: "Competitive analysis",
    detail:
      "Learn who you're competing with on the results page, and build the strategy that outperforms them.",
  },
  {
    title: "Complete SEO audits",
    detail:
      "A full pass over the site to find technical problems and the opportunities that are easiest to miss.",
  },
  {
    title: "Regular reporting on SEO",
    detail:
      "Thorough data on your results, kept in plain language, with someone engaged enough to explain it.",
  },
  {
    title: "Content strategy",
    detail:
      "A plan for what to write, when, and how to get the most out of it - so you don't waste time on content that doesn't help.",
  },
];
