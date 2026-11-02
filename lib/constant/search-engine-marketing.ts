export const SEM_QUERY = "office chair supplier mumbai";

export type SearchResult = {
  displayUrl: string;
  headline: string;
  description: string;
  sitelinks?: string[];
  image?: { src: string; alt: string };
};

export const SPONSORED_RESULTS: SearchResult[] = [
  {
    displayUrl: "yourbrand.in › office-chairs",
    headline: "Office chairs delivered in Mumbai | Bulk orders welcome",
    description:
      "Ergonomic seating for teams of 5 to 500. Free site visit, five-year frame warranty, GST invoice the same day.",
    sitelinks: ["Bulk pricing", "Warranty", "Book a site visit"],
    image: {
      src: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=400&q=75",
      alt: "A tidy desk with a laptop and chair in a modern office",
    },
  },
  {
    displayUrl: "yourbrand.in › ergonomic-collection",
    headline: "Ergonomic chairs for long working hours",
    description:
      "Mesh, mid-back and executive models in stock. Same-week delivery across Mumbai, Thane and Navi Mumbai.",
    sitelinks: ["Mesh chairs", "In stock today"],
  },
];

export const ORGANIC_PLACEHOLDER = {
  displayUrl: "directory.example.com › suppliers",
  headline: "Office furniture suppliers in Mumbai - directory listing",
  description: "A list of suppliers, updated whenever someone remembers to.",
};

export type Claim = {
  title: string;
  description: string;
  image: { src: string; alt: string };
};

export const WHY_CHOOSE: Claim[] = [
  {
    title: "Strategies driven by data",
    description:
      "We don't toss darts into the void. Our SEM specialists use data and analytics to build focused tactics with measurable outcomes. Every decision is backed by real insights and performance metrics. This approach ensures your marketing budget is spent wisely and effectively.",
    image: {
      src: "https://images.unsplash.com/photo-1556155092-490a1ba16284?auto=format&fit=crop&w=900&q=75",
      alt: "A person working on a MacBook Pro",
    },
  },
  {
    title: "Regular updates",
    description:
      "Open communication is part of how we work. You'll never be left in the dark about how a campaign is actually performing. We provide detailed reports and insights at regular intervals. Our team is always available to discuss progress and answer your questions.",
    image: {
      src: "https://images.unsplash.com/photo-1603791440384-56cd371ee9a7?auto=format&fit=crop&w=900&q=75",
      alt: "A MacBook Pro open on a dark surface",
    },
  },
  {
    title: "360° perspective",
    description:
      "Our work extends beyond keywords - competitive analysis, on-page optimisation and the technical groundwork that lets paid clicks land somewhere worth landing. We consider every aspect of your digital presence to maximize results. From user experience to conversion optimization, we cover all the bases.",
    image: {
      src: "https://images.unsplash.com/photo-1610376096719-9819725cfb00?auto=format&fit=crop&w=900&q=75",
      alt: "A black and white street sign against the sky",
    },
  },
  {
    title: "Track record of success",
    description:
      "We've helped businesses of all sizes achieve high rankings and notable lifts in traffic and conversions. Our proven strategies have delivered consistent results across various industries. Client success stories and case studies demonstrate our ability to drive real business growth.",
    image: {
      src: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=75",
      alt: "A laptop showing an analytics dashboard on a glass table",
    },
  },
];

export type AuctionCell = {
  term: string;
  caption: string;
  detail: string;
};

export const AUCTION_CELLS: AuctionCell[] = [
  {
    term: "Your bid",
    caption: "What a click is worth to you",
    detail:
      "Set from margin and conversion rate, not from a round number that sounds confident.",
  },
  {
    term: "Relevance",
    caption: "How well the ad and landing page match the query",
    detail:
      "A better-matched keyword earns a lower price for the same position. This is the part we write.",
  },
  {
    term: "Ad rank",
    caption: "Whether you show, and where",
    detail:
      "Bid times relevance, adjusted for extensions and device. Miss the threshold and you don't appear at all.",
  },
];

export type TargetControl = {
  label: string;
  options: string[];
  active: number;
};

export const TARGET_CONTROLS: TargetControl[] = [
  {
    label: "Location",
    options: ["Mumbai", "Thane", "Navi Mumbai", "Pan India"],
    active: 0,
  },
  {
    label: "Schedule",
    options: ["Weekdays 9–6", "Always on", "Evenings only"],
    active: 0,
  },
  {
    label: "Device",
    options: ["Mobile", "Desktop", "Tablet"],
    active: 1,
  },
  {
    label: "Search partners",
    options: ["Google only", "Google + partners"],
    active: 0,
  },
];

export const NEGATIVE_KEYWORDS = [
  "free",
  "jobs",
  "DIY",
  "second hand",
  "used",
  "course",
];

export type Deliverable = {
  title: string;
  description: string;
};

export const SEM_DELIVERABLES: Deliverable[] = [
  {
    title: "Keyword research & targeting",
    description:
      "We work out which keywords your intended audience actually uses, then build a plan to be there for them.",
  },
  {
    title: "On-page optimisation",
    description:
      "Your website and landing pages tuned so the click you paid for arrives somewhere that earns it.",
  },
  {
    title: "Technical SEO implementation & audit",
    description:
      "We find and fix the technical problems that quietly hold a page back from ranking.",
  },
  {
    title: "Link building",
    description:
      "High-quality backlinks from reputable sites, which raises both trustworthiness and rating.",
  },
  {
    title: "Campaign reporting & analysis",
    description:
      "Regular reports and plain-language insight, so you can see progress and decide what to do next.",
  },
];
