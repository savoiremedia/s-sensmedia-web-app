export type CaseStudyBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "list"; items: string[] };

export type Project = {
  slug: string;
  title: string;
  client: string;
  /** Live client site. Placeholder host - swap in the real URL. */
  website?: string;
  service: string;
  year: string;
  excerpt: string;
  cover: { src: string; alt: string };
  stats: { value: string; label: string }[];
  body: CaseStudyBlock[];
};

export type PortfolioService = {
  name: string;
  slug: string;
  href: string;
};

export const PORTFOLIO_SERVICES: PortfolioService[] = [
  {
    name: "Branding",
    slug: "branding",
    href: "/services/business-services/brand-management",
  },
  {
    name: "Consultant",
    slug: "consultant",
    href: "/services/business-services/consultant",
  },
  {
    name: "Graphic Designing & Video Editing",
    slug: "graphic-designing-video-editing",
    href: "/services/business-services/graphic-designing-&-video-editing",
  },
  {
    name: "Affiliate Marketing",
    slug: "affiliate-marketing",
    href: "/services/digital-marketing-services/affiliate-marketing",
  },
  {
    name: "E-commerce Marketing",
    slug: "e-commerce-marketing",
    href: "/services/digital-marketing-services/ecommerce-marketing",
  },
  {
    name: "Influencer Marketing",
    slug: "influencer-marketing",
    href: "/services/digital-marketing-services/influencer-marketing",
  },
  {
    name: "Paid Advertising",
    slug: "paid-advertising",
    href: "/services/digital-marketing-services/paid-advertising",
  },
  {
    name: "Social Media Marketing",
    slug: "social-media-marketing",
    href: "/services/digital-marketing-services/social-media-marketing",
  },
  {
    name: "Social Media Optimization",
    slug: "social-media-optimization",
    href: "/services/digital-marketing-services/social-media-optimization",
  },
  {
    name: "Designing & Development",
    slug: "designing-development",
    href: "/services/web-services/designing-development",
  },
  {
    name: "Search Engine Marketing",
    slug: "search-engine-marketing",
    href: "/services/web-services/search-engine-marketing",
  },
  {
    name: "Search Engine Optimization",
    slug: "search-engine-optimization",
    href: "/services/web-services/search-engine-optimization",
  },
];


export const PROJECTS: Project[] = [
  {
    slug: "aurelia-jewels-search",
    title: "Rebuilding search campaigns around real margins",
    client: "Aurelia Jewels",
    website: "https://aurelia-jewels.example.com",
    service: "search-engine-marketing",
    year: "2026",
    excerpt:
      "A jewellery retailer's campaigns were spending on clicks nobody could profit from. We re-derived every bid from margin up.",
    cover: {
      src: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1600&q=75",
      alt: "An analytics dashboard open on a laptop",
    },
    stats: [
      { value: "+212%", label: "qualified leads" },
      { value: "3.4×", label: "return on ad spend" },
    ],
    body: [
      { type: "heading", text: "The challenge" },
      {
        type: "paragraph",
        text: "Eight months of paid search, a healthy click volume, and almost no attributed sales. Bids were set to match competitors rather than what a sale was worth.",
      },
      { type: "heading", text: "What we did" },
      {
        type: "list",
        items: [
          "Rebuilt the bid ceiling from margin per sale and measured conversion rate",
          "Split campaigns by product line so high-margin pieces could bid higher",
          "Paused the search terms that had never produced a sale in eight months",
        ],
      },
      { type: "heading", text: "What changed" },
      {
        type: "paragraph",
        text: "Spend fell in the first month while qualified enquiries rose. The account now runs on a ceiling nobody has to argue about - the maths decides.",
      },
    ],
  },
  {
    slug: "verde-skincare-funnel",
    title: "An e-commerce funnel that stopped leaking at checkout",
    client: "Verdé Skincare",
    website: "https://verde-skincare.example.com",
    service: "e-commerce-marketing",
    year: "2025",
    excerpt:
      "Traffic was fine; the checkout wasn't. We fixed the last three screens before touching a single ad.",
    cover: {
      src: "https://images.unsplash.com/photo-1603145733146-ae562a55031e?auto=format&fit=crop&w=1600&q=75",
      alt: "A phone showing a product page",
    },
    stats: [
      { value: "+41%", label: "checkout conversion" },
      { value: "−28%", label: "cart abandonment" },
    ],
    body: [
      { type: "heading", text: "The challenge" },
      {
        type: "paragraph",
        text: "The store was buying traffic it couldn't keep. Shoppers reached the cart, hesitated at shipping costs, and left.",
      },
      { type: "heading", text: "What we did" },
      {
        type: "paragraph",
        text: "We moved delivery estimates above the fold, cut checkout from four screens to two, and put the bundle offer where the hesitation happened instead of on the homepage.",
      },
      { type: "heading", text: "What changed" },
      {
        type: "paragraph",
        text: "Same traffic, materially more orders - and every ad rupee now lands on a page that finishes the job.",
      },
    ],
  },
  {
    slug: "nest-and-nook-social",
    title: "A home decor feed people actually save",
    client: "Nest & Nook",
    website: "https://nest-and-nook.example.com",
    service: "social-media-marketing",
    year: "2025",
    excerpt:
      "Daily posts nobody kept. We traded the calendar for three formats worth saving.",
    cover: {
      src: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1600&q=75",
      alt: "A styled interior corner with warm light",
    },
    stats: [
      { value: "+186%", label: "saves per post" },
      { value: "2.1M", label: "organic views" },
    ],
    body: [
      { type: "heading", text: "The challenge" },
      {
        type: "paragraph",
        text: "The feed was consistent and forgettable - product shots on a schedule, with no reason to save, share, or return.",
      },
      { type: "heading", text: "What we did" },
      {
        type: "paragraph",
        text: "We cut to three repeatable formats: a room breakdown, a before-and-after, and a buyer's guide. Each one ends with something worth keeping.",
      },
      { type: "heading", text: "What changed" },
      {
        type: "paragraph",
        text: "Saves became the biggest signal on the account, and the guides now drive more site visits than any paid placement did.",
      },
    ],
  },
  {
    slug: "metrocabs-booking-site",
    title: "A booking site rebuilt in six weeks",
    client: "MetroCabs",
    website: "https://metrocabs.example.com",
    service: "designing-development",
    year: "2025",
    excerpt:
      "A cab booking flow that took eleven taps on a phone. We rebuilt it to three.",
    cover: {
      src: "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=1600&q=75",
      alt: "Code on a screen during a rebuild",
    },
    stats: [
      { value: "+64%", label: "mobile bookings" },
      { value: "0.9s", label: "first load, from 2.4s" },
    ],
    body: [
      { type: "heading", text: "The challenge" },
      {
        type: "paragraph",
        text: "Most bookings came from phones, and most phones abandoned the old flow halfway through. The site took longer to load than the ride took to book.",
      },
      { type: "heading", text: "What we did" },
      {
        type: "paragraph",
        text: "We rebuilt the flow around one screen - pickup, drop, price, confirm - and shipped the new front end with images served at the sizes each device actually needs.",
      },
      { type: "heading", text: "What changed" },
      {
        type: "paragraph",
        text: "Bookings from mobile rose sharply within a month, and support tickets about the booking form stopped entirely.",
      },
    ],
  },
  {
    slug: "saffron-and-sage-video",
    title: "A menu, a reel format, and a queue out the door",
    client: "Saffron & Sage",
    website: "https://saffron-and-sage.example.com",
    service: "graphic-designing-video-editing",
    year: "2024",
    excerpt:
      "One restaurant, inconsistent everything. We built a visual kit and a video format the kitchen could keep up with.",
    cover: {
      src: "https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?auto=format&fit=crop&w=1600&q=75",
      alt: "Design materials laid out on a table",
    },
    stats: [
      { value: "+38%", label: "Saturday covers" },
      { value: "46", label: "reels in the format" },
    ],
    body: [
      { type: "heading", text: "The challenge" },
      {
        type: "paragraph",
        text: "Menus, posters and reels each looked like a different restaurant. Nothing was wrong exactly - nothing was recognisable either.",
      },
      { type: "heading", text: "What we did" },
      {
        type: "paragraph",
        text: "We designed one menu system, a poster template set, and a fixed 20-second reel format shot in-house: dish, hands, reaction. No voiceover, no stock.",
      },
      { type: "heading", text: "What changed" },
      {
        type: "paragraph",
        text: "The kitchen can produce a week of video in an afternoon, and regulars started recognising posts before they read the handle.",
      },
    ],
  },
  {
    slug: "lumen-interiors-brand",
    title: "One identity system for a studio that outgrew its logo",
    client: "Lumen Interiors",
    website: "https://lumen-interiors.example.com",
    service: "branding",
    year: "2024",
    excerpt:
      "Forty documents, four fonts, and no rules. We wrote the system the studio had been improvising for years.",
    cover: {
      src: "https://images.unsplash.com/photo-1572044162444-ad60f128bdea?auto=format&fit=crop&w=1600&q=75",
      alt: "Brand collateral arranged on a desk",
    },
    stats: [
      { value: "3 weeks", label: "from audit to rollout" },
      { value: "+52%", label: "direct enquiries" },
    ],
    body: [
      { type: "heading", text: "The challenge" },
      {
        type: "paragraph",
        text: "The work was premium; the paperwork wasn't. Proposals, site boards and social posts each used different type, colour, and spacing.",
      },
      { type: "heading", text: "What we did" },
      {
        type: "paragraph",
        text: "We kept the mark, rebuilt everything around it - a two-typeface pairing, a four-colour palette with fixed roles, and templates for the twelve documents the studio sends most.",
      },
      { type: "heading", text: "What changed" },
      {
        type: "paragraph",
        text: "Nothing looks improvised now, and the team stopped asking designers for one-off layouts.",
      },
    ],
  },
  {
    slug: "trailhead-paid-ads",
    title: "Cutting spend while scaling orders",
    client: "Trailhead Outdoors",
    website: "https://trailhead-outdoors.example.com",
    service: "paid-advertising",
    year: "2026",
    excerpt:
      "The account had grown by adding budget every quarter. We grew it by removing what wasn't working.",
    cover: {
      src: "https://images.unsplash.com/photo-1603791440384-56cd371ee9a7?auto=format&fit=crop&w=1600&q=75",
      alt: "A marketing performance chart on a screen",
    },
    stats: [
      { value: "−31%", label: "cost per order" },
      { value: "+58%", label: "monthly orders" },
    ],
    body: [
      { type: "heading", text: "The challenge" },
      {
        type: "paragraph",
        text: "Four channels, one reporting deck, and a steady rise in cost per order that nobody could attribute to a single cause.",
      },
      { type: "heading", text: "What we did" },
      {
        type: "list",
        items: [
          "Gave each channel one job and judged it only on that",
          "Moved budget out of the two channels returning under half the rest",
          "Rebuilt creative around the three products that actually carry margin",
        ],
      },
      { type: "heading", text: "What changed" },
      {
        type: "paragraph",
        text: "Fewer channels, lower cost per order, more orders - and a reporting deck that fits on one page.",
      },
    ],
  },
  {
    slug: "paws-and-whiskers-social",
    title: "Turning a pet store into a daily follow",
    client: "Paws & Whiskers",
    website: "https://paws-and-whiskers.example.com",
    service: "social-media-optimization",
    year: "2025",
    excerpt:
      "A neighbourhood pet store with a posting problem. We gave the account a reason to exist daily.",
    cover: {
      src: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=1600&q=75",
      alt: "A golden retriever puppy holding a flower",
    },
    stats: [
      { value: "+54k", label: "followers in a year" },
      { value: "3.2×", label: "link taps" },
    ],
    body: [
      { type: "heading", text: "The challenge" },
      {
        type: "paragraph",
        text: "Products were listed, discounts were posted, and the audience never grew past friends and family.",
      },
      { type: "heading", text: "What we did" },
      {
        type: "paragraph",
        text: "We rebuilt the profile around what owners come for - pet care they can use today - and let the shop appear inside that instead of leading with it.",
      },
      { type: "heading", text: "What changed" },
      {
        type: "paragraph",
        text: "Followers stopped being a vanity number; link taps became the store's second-busiest storefront.",
      },
    ],
  },
  {
    slug: "urban-tadka-influencers",
    title: "Creator-led launches for a cloud kitchen",
    client: "Urban Tadka",
    website: "https://urban-tadka.example.com",
    service: "influencer-marketing",
    year: "2025",
    excerpt:
      "No dining room, no walk-ins - so we built launch moments with creators who already had the neighbourhood.",
    cover: {
      src: "https://images.unsplash.com/photo-1639591311409-d6499c0784bc?auto=format&fit=crop&w=1600&q=75",
      alt: "A phone recording vertical video",
    },
    stats: [
      { value: "2.4M", label: "views across 18 creators" },
      { value: "+27%", label: "weekly orders" },
    ],
    body: [
      { type: "heading", text: "The challenge" },
      {
        type: "paragraph",
        text: "A new kitchen in a crowded delivery zone, with no storefront to drive past and no budget for broad awareness media.",
      },
      { type: "heading", text: "What we did" },
      {
        type: "paragraph",
        text: "We picked eighteen creators by delivery radius rather than follower count, gave each one a dish to own, and tracked orders per creator instead of views per post.",
      },
      { type: "heading", text: "What changed" },
      {
        type: "paragraph",
        text: "The launch week sold out the kitchen, and six creators are now on a monthly rotation.",
      },
    ],
  },
  {
    slug: "finlock-homes-seo",
    title: "Ranking for the searches that lead to site visits",
    client: "Finlock Homes",
    website: "https://finlock-homes.example.com",
    service: "search-engine-optimization",
    year: "2024",
    excerpt:
      "Traffic for definitional queries nobody nearby. We rebuilt the site around the searches buyers actually make.",
    cover: {
      src: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1600&q=75",
      alt: "A notebook beside a laptop during keyword planning",
    },
    stats: [
      { value: "+168%", label: "organic enquiries" },
      { value: "12", label: "keywords in the top three" },
    ],
    body: [
      { type: "heading", text: "The challenge" },
      {
        type: "paragraph",
        text: "The blog ranked for questions, the site ranked for nothing, and sales pages competed with each other for the same phrase.",
      },
      { type: "heading", text: "What we did" },
      {
        type: "list",
        items: [
          "Merged competing pages so each service had exactly one strong URL",
          "Wrote location and buyer-stage pages from the sales team's real call notes",
          "Fixed the template issues that had kept half the site out of the index",
        ],
      },
      { type: "heading", text: "What changed" },
      {
        type: "paragraph",
        text: "Twelve commercial keywords moved into the top three, and organic became the channel with the shortest path to a site visit.",
      },
    ],
  },
  {
    slug: "bloom-fitness-consulting",
    title: "A growth audit that stopped the budget bleed",
    client: "Bloom Fitness",
    website: "https://bloom-fitness.example.com",
    service: "consultant",
    year: "2024",
    excerpt:
      "They didn't need a new strategy deck. They needed someone to say which half of the current one to switch off.",
    cover: {
      src: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=1600&q=75",
      alt: "A consultant presenting notes in a meeting",
    },
    stats: [
      { value: "−22%", label: "wasted spend" },
      { value: "9 weeks", label: "to payback" },
    ],
    body: [
      { type: "heading", text: "The challenge" },
      {
        type: "paragraph",
        text: "Membership growth had flattened while spend rose, and every channel reported itself as essential.",
      },
      { type: "heading", text: "What we did" },
      {
        type: "paragraph",
        text: "A two-week audit traced each channel to sign-ups and retention, then we cut the two that couldn't show either - and rebuilt the offer they were carrying.",
      },
      { type: "heading", text: "What changed" },
      {
        type: "paragraph",
        text: "Spend fell by a fifth without losing volume, and the team now reviews channels on a fixed quarterly cadence.",
      },
    ],
  },
  {
    slug: "masala-box-affiliate",
    title: "A referral program that pays for itself",
    client: "Masala Box",
    website: "https://masala-box.example.com",
    service: "affiliate-marketing",
    year: "2025",
    excerpt:
      "A spice subscription with advocates already talking - we gave them a reason to share with tracking attached.",
    cover: {
      src: "https://images.unsplash.com/photo-1633307057722-a4740ba0c5d0?auto=format&fit=crop&w=1600&q=75",
      alt: "A package ready to ship",
    },
    stats: [
      { value: "31%", label: "of sales from affiliates" },
      { value: "1.9×", label: "program ROI" },
    ],
    body: [
      { type: "heading", text: "The challenge" },
      {
        type: "paragraph",
        text: "Customers recommended the product constantly and got nothing back, so none of it could be measured and none of it repeated.",
      },
      { type: "heading", text: "What we did" },
      {
        type: "paragraph",
        text: "We launched a two-sided referral program with per-share links, a first-box reward, and a public leaderboard for the top ten sharers.",
      },
      { type: "heading", text: "What changed" },
      {
        type: "paragraph",
        text: "A third of sales now arrive through affiliates, and the reward cost sits comfortably inside the margin.",
      },
    ],
  },
  {
    slug: "vidya-online-exam-search",
    title: "Exam-season search, planned a quarter ahead",
    client: "Vidya Online",
    website: "https://vidya-online.example.com",
    service: "search-engine-marketing",
    year: "2025",
    excerpt:
      "Coaching enquiries spike for six weeks a year. We built the account so the budget arrives with the spike.",
    cover: {
      src: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=1600&q=75",
      alt: "A person working at a laptop",
    },
    stats: [
      { value: "+89%", label: "enrolments from search" },
      { value: "−24%", label: "cost per lead" },
    ],
    body: [
      { type: "heading", text: "The challenge" },
      {
        type: "paragraph",
        text: "Budget ran evenly across the year while demand didn't - the cheapest leads arrived in the off-season, when nobody was enrolling.",
      },
      { type: "heading", text: "What we did" },
      {
        type: "paragraph",
        text: "We modelled the last three years of enquiry timing, shifted spend into the six-week windows, and pre-built landing pages for each exam category before the season opened.",
      },
      { type: "heading", text: "What changed" },
      {
        type: "paragraph",
        text: "The account now spends its budget in the weeks that matter and the sales team gets leads in the order they can call them.",
      },
    ],
  },
  {
    slug: "clearroute-logistics-brand",
    title: "A B2B brand that finally looks like the operation",
    client: "ClearRoute Logistics",
    website: "https://clearroute-logistics.example.com",
    service: "branding",
    year: "2026",
    excerpt:
      "Six branches, six versions of the logo. One system later, everything the company sends looks like one company.",
    cover: {
      src: "https://images.unsplash.com/photo-1610376096719-9819725cfb00?auto=format&fit=crop&w=1600&q=75",
      alt: "A logistics yard with stacked containers",
    },
    stats: [
      { value: "3 weeks", label: "to full rollout" },
      { value: "+44%", label: "inbound enquiries" },
    ],
    body: [
      { type: "heading", text: "The challenge" },
      {
        type: "paragraph",
        text: "Branches had been making their own decks, signage and rate cards for years. Customers travelling between depots saw six different companies.",
      },
      { type: "heading", text: "What we did" },
      {
        type: "paragraph",
        text: "We consolidated to one mark, one typeface pair and a template kit for the documents that leave the building - proposals, rate cards, vehicle signage, email signatures.",
      },
      { type: "heading", text: "What changed" },
      {
        type: "paragraph",
        text: "Rollout took three weeks across all six branches, and inbound enquiries rose as the company started reading as one operation.",
      },
    ],
  },
];

export function getProjects(service?: string): Project[] {
  const sorted = [...PROJECTS].sort((a, b) => b.year.localeCompare(a.year));
  if (!service) return sorted;
  return sorted.filter((project) => project.service === service);
}

export function getProject(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

export function getNextProject(slug: string): Project {
  const index = PROJECTS.findIndex((project) => project.slug === slug);
  return PROJECTS[(index + 1 + PROJECTS.length) % PROJECTS.length];
}

export function getServiceBySlug(slug: string): PortfolioService | undefined {
  return PORTFOLIO_SERVICES.find((service) => service.slug === slug);
}

export type ServiceCount = PortfolioService & { count: number };

export function getServicesWithCounts(): ServiceCount[] {
  return PORTFOLIO_SERVICES.map((service) => ({
    ...service,
    count: PROJECTS.filter((project) => project.service === service.slug)
      .length,
  })).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}
