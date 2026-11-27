export type BlogBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "list"; items: string[] };

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  category: string;
  tags: string[];

  date: string;
  readTime: string;
  cover: { src: string; alt: string };
  body: BlogBlock[];
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "what-a-click-actually-costs",
    title: "What a click actually costs you",
    description:
      "Cost per click is the number everyone quotes, and almost never the one that decides anything. Here's the maths we run before raising a bid.",
    category: "Search marketing",
    tags: ["google ads", "budget"],
    date: "2026-09-28",
    readTime: "7 min read",
    cover: {
      src: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=75",
      alt: "An analytics dashboard open on a laptop",
    },
    body: [
      {
        type: "paragraph",
        text: "Ask what a click costs and you'll get an average - cost per click across a month of campaigns. It's a real number, and it's almost never the one that decides whether search works for you.",
      },
      {
        type: "heading",
        text: "Start from margin, not from the market",
      },
      {
        type: "paragraph",
        text: "We work backwards. Margin per sale, times how often a click turns into a sale, gives the most you can pay for that click and still make money. If the auction charges less, everything above the line is profit. If it charges more, no amount of optimisation will save the campaign - the maths was wrong before it started.",
      },
      {
        type: "list",
        items: [
          "Margin per sale, net of shipping and returns",
          "Conversion rate from the last 90 days, not all time",
          "The share of sales that needed more than one click to arrive",
        ],
      },
      {
        type: "paragraph",
        text: "Once that ceiling exists, bidding gets calmer. A expensive click isn't a crisis, it's a signal to lower the bid or fix the page - and knowing which of the two is the whole job.",
      },
    ],
  },
  {
    slug: "a-one-weekend-seo-audit",
    title: "A one-weekend SEO audit",
    description:
      "You don't need a consultant to find the twenty things holding a site back. This is the checklist we run before we quote anyone.",
    category: "SEO",
    tags: ["seo", "audit", "content"],
    date: "2026-09-10",
    readTime: "6 min read",
    cover: {
      src: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1400&q=75",
      alt: "A notebook and laptop on a desk during focused work",
    },
    body: [
      {
        type: "paragraph",
        text: "Most sites aren't hiding a penalty. They're hiding a slow template, forty pages competing for the same keyword, and a contact form that takes four seconds to appear. Two days is enough to find them.",
      },
      { type: "heading", text: "Four passes, in this order" },
      {
        type: "list",
        items: [
          "Crawl the site and count what's actually indexed versus what you think exists",
          "Read every title and description once - duplication shows up immediately",
          "Run the homepage and your two biggest landing pages through a speed test on mobile",
          "Follow the internal links from your best page and see how far they reach",
        ],
      },
      {
        type: "paragraph",
        text: "Fix in that order too. Indexation problems make every other number look worse than it is, and speed wins are usually a plugin or two away rather than a rebuild.",
      },
      {
        type: "paragraph",
        text: "What the weekend won't tell you is whether the content deserves to rank. That takes longer, and it's the part worth paying someone for.",
      },
    ],
  },
  {
    slug: "reels-that-sell",
    title: "Reels that sell without looking like an ad",
    description:
      "The hook decides everything, and most brands spend it on their logo. What we've learned running short video for local businesses.",
    category: "Social media",
    tags: ["instagram", "reels", "content"],
    date: "2026-08-19",
    readTime: "5 min read",
    cover: {
      src: "https://images.unsplash.com/photo-1639591311409-d6499c0784bc?auto=format&fit=crop&w=1400&q=75",
      alt: "A phone recording vertical video",
    },
    body: [
      {
        type: "paragraph",
        text: "Short video rewards the same thing every time: starting in the middle. The posts that work open on the problem, the result, or an argument - never on a title card.",
      },
      { type: "heading", text: "The first three seconds" },
      {
        type: "paragraph",
        text: "Show the finished thing, the awkward first attempt, or say the sentence your customer would say. We've stopped writing hooks separately from the video - the hook is what the first frame shows.",
      },
      { type: "heading", text: "What we cut" },
      {
        type: "list",
        items: [
          "Intros - the brand name appears in the caption and the end frame",
          "Stock-feeling b-roll - one real shot of the shop beats any library",
          "Calls to action longer than four words",
        ],
      },
      {
        type: "paragraph",
        text: "Consistency still matters, but a calendar isn't a strategy. One video a week that starts properly will beat seven that open with a logo.",
      },
    ],
  },
  {
    slug: "write-the-landing-page-first",
    title: "Write the landing page before the ad",
    description:
      "Ads get easier the moment the page already exists. The order you work in matters more than most teams admit.",
    category: "Search marketing",
    tags: ["cro", "copy"],
    date: "2026-07-30",
    readTime: "4 min read",
    cover: {
      src: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=1400&q=75",
      alt: "Someone writing on a laptop at a desk",
    },
    body: [
      {
        type: "paragraph",
        text: "Teams often write ads first because ads are small and feel quick. Then the click lands on a homepage built for everyone, and the campaign spends the next month paying for a mismatch.",
      },
      {
        type: "heading",
        text: "The page is the argument",
      },
      {
        type: "paragraph",
        text: "When you write the page first, you decide what the offer is, who it's for, and what proof it carries. The ad then has an easy job: repeat one line of that argument to the one person searching for it.",
      },
      {
        type: "paragraph",
        text: "It also makes the numbers honest. A page that converts tells you the message is right; a page that doesn't tells you to change the offer before you touch the bid.",
      },
    ],
  },
  {
    slug: "reporting-that-people-read",
    title: "Reporting that people actually read",
    description:
      "Most monthly reports get one skim, then get closed forever. We restructured ours around three questions - here they are.",
    category: "Analytics",
    tags: ["reporting"],
    date: "2026-06-24",
    readTime: "5 min read",
    cover: {
      src: "https://images.unsplash.com/photo-1573497491208-6b1acb260507?auto=format&fit=crop&w=1400&q=75",
      alt: "A printed report and pen on a meeting table",
    },
    body: [
      {
        type: "paragraph",
        text: "A report with twenty-two charts is a report nobody finishes. The ones that get read answer three questions in the first screen and keep the rest as backup.",
      },
      {
        type: "list",
        items: [
          "What did we spend, and what came back?",
          "What did we learn that changes next month?",
          "What do we need from you to proceed?",
        ],
      },
      {
        type: "heading",
        text: "Learnings beat metrics",
      },
      {
        type: "paragraph",
        text: "Anyone can pull a metric. The line clients remember is the one that says which keyword we paused, which creative lost, and what we'll test instead. Put that above the charts - and send the report on the same date every month so it gets a real read.",
      },
    ],
  },
  {
    slug: "cut-channels-before-adding-more",
    title: "Why we usually cut channels before we add more",
    description:
      "Growth rarely arrives with another platform. It usually arrives by moving budget out of the one that quietly isn't working.",
    category: "Analytics",
    tags: ["strategy", "budget"],
    date: "2026-05-14",
    readTime: "6 min read",
    cover: {
      src: "https://images.unsplash.com/photo-1627719172038-611c725920bc?auto=format&fit=crop&w=1400&q=75",
      alt: "A phone showing an online store",
    },
    body: [
      {
        type: "paragraph",
        text: 'The default growth question is "should we be on this platform too?" The better one is usually "which of these is doing half the work for all the money?"',
      },
      { type: "heading", text: "Channels that earn their keep" },
      {
        type: "paragraph",
        text: "Every channel you run splits the team's attention: one more report, one more set of creative, one more thing that gets reviewed instead of improved. A channel that returns less than the effort it consumes is costing you twice.",
      },
      {
        type: "list",
        items: [
          "Give each channel a job - leads, repeat sales, or discovery - and judge it on that only",
          "Review on a fixed cadence, never mid-flight",
          "Move the money before you add the channel",
        ],
      },
      {
        type: "paragraph",
        text: "We've never seen a client regret consolidating for a quarter. Focus compounds faster than coverage does.",
      },
    ],
  },
  {
    slug: "alt-text-for-people-first",
    title: "Alt text is for people first, crawlers second",
    description:
      "Good alt text describes the image for someone who can't see it. The search benefit is a side effect of doing that properly.",
    category: "SEO",
    tags: ["seo", "accessibility", "content"],
    date: "2026-04-02",
    readTime: "4 min read",
    cover: {
      src: "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=1400&q=75",
      alt: "Code on a screen",
    },
    body: [
      {
        type: "paragraph",
        text: "Alt text written for a crawler tends to read like one: a list of keywords in quotation marks. Alt text written for a person describes what the image is actually doing on the page.",
      },
      {
        type: "heading",
        text: "Describe the job of the image",
      },
      {
        type: "paragraph",
        text: '"Blue running shoe, side view, sole visible" beats "best running shoes Mumbai buy online" for everyone - a screen-reader user understands what they\'re being shown, and a search engine gets the same clarity it would from good filename hygiene.',
      },
      {
        type: "list",
        items: [
          "If the image carries information, say what it says",
          "If it's decorative, leave the alt attribute empty",
          "Never repeat the caption word for word",
        ],
      },
    ],
  },
  {
    slug: "consistent-brand-look-small-budget",
    title: "A consistent brand look on a small budget",
    description:
      "You don't need a rebrand to look like one company. You need three decisions, and the discipline to keep making them.",
    category: "Creative & design",
    tags: ["branding", "design"],
    date: "2026-02-18",
    readTime: "5 min read",
    cover: {
      src: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=1400&q=75",
      alt: "Colour swatches and design materials on a desk",
    },
    body: [
      {
        type: "paragraph",
        text: "Inconsistency is rarely a design problem. It's a decision problem: every post is made from scratch, so every post makes different calls.",
      },
      {
        type: "heading",
        text: "Three decisions that hold a feed together",
      },
      {
        type: "list",
        items: [
          "One typeface pairing, with two sizes that never change",
          "A palette of four colours, each with a fixed job",
          "One layout template for announcements, one for products",
        ],
      },
      {
        type: "paragraph",
        text: "Write those down in a page anyone can open. Consistency comes from fewer choices made once, not from stricter taste applied weekly.",
      },
    ],
  },
  {
    slug: "first-thousand-rupees-of-ad-spend",
    title: "Your first ₹1,000 of ad spend should buy learning",
    description:
      "Early spend isn't meant to make money. It's meant to tell you which message, audience and offer survive contact with real people.",
    category: "Search marketing",
    tags: ["google ads", "budget", "strategy"],
    date: "2026-01-20",
    readTime: "5 min read",
    cover: {
      src: "https://images.unsplash.com/photo-1434626881859-194d67b2b86f?auto=format&fit=crop&w=1400&q=75",
      alt: "An outdoor advertising billboard against the sky",
    },
    body: [
      {
        type: "paragraph",
        text: "The first week of a campaign has one job: find out which of your assumptions was wrong. Treating it as a revenue week sets everyone up to defend the wrong things.",
      },
      {
        type: "heading",
        text: "What the small budget should answer",
      },
      {
        type: "list",
        items: [
          "Which of the four messages earned the most qualified clicks",
          "Which search terms we never want to pay for again",
          "Whether the landing page converts at all before we send more traffic",
        ],
      },
      {
        type: "paragraph",
        text: "Once those answers exist, scaling is arithmetic instead of optimism. Until then, every rupee spent on volume is a rupee spent confirming something you guessed.",
      },
    ],
  },
  {
    slug: "posting-daily-isnt-a-strategy",
    title: "Posting daily isn't a strategy",
    description:
      "Consistency helps, but a calendar is not a plan. What we look at instead when a feed isn't producing anything.",
    category: "Social media",
    tags: ["instagram", "content"],
    date: "2026-01-09",
    readTime: "4 min read",
    cover: {
      src: "https://images.unsplash.com/photo-1622782914767-404fb9ab3f57?auto=format&fit=crop&w=1400&q=75",
      alt: "A person using a phone in a bright room",
    },
    body: [
      {
        type: "paragraph",
        text: "Daily posting is a scheduling habit. It keeps the lights on. It doesn't decide who sees the work, why they'd care, or what happens after they do.",
      },
      {
        type: "heading",
        text: "Ask three questions instead",
      },
      {
        type: "list",
        items: [
          'Who is this post for - one specific person, not "our audience"',
          "What should they do in the next ten seconds",
          "Would we still make it if it couldn't be attributed",
        ],
      },
      {
        type: "paragraph",
        text: "Posts that pass that test can run three times a week and outperform a full calendar of filler. Volume is a cost. Resonance is the asset.",
      },
    ],
  },
];

/** Reads the first value of a repeated query param, e.g. ?category=x. */
export function firstSearchParam(
  value: string | string[] | undefined,
): string | undefined {
  return typeof value === "string" && value.length > 0 ? value : undefined;
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/&/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function formatBlogDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

/** All posts, newest first. */
export function getBlogPosts(): BlogPost[] {
  return [...BLOG_POSTS].sort((a, b) => b.date.localeCompare(a.date));
}

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

export function filterBlogPosts(filters: {
  category?: string;
  tag?: string;
}): BlogPost[] {
  return getBlogPosts().filter((post) => {
    if (filters.category && slugify(post.category) !== filters.category) {
      return false;
    }
    if (filters.tag && !post.tags.some((tag) => slugify(tag) === filters.tag)) {
      return false;
    }
    return true;
  });
}

export function getLatestPosts(count: number): BlogPost[] {
  return getBlogPosts().slice(0, count);
}

/** Same category first, then anything else - never the post itself. */
export function getRelatedPosts(post: BlogPost, count: number): BlogPost[] {
  const others = getBlogPosts().filter(
    (candidate) => candidate.slug !== post.slug,
  );
  const sameCategory = others.filter(
    (candidate) => candidate.category === post.category,
  );
  const rest = others.filter(
    (candidate) => candidate.category !== post.category,
  );
  return [...sameCategory, ...rest].slice(0, count);
}

export type BlogTaxonomy = {
  name: string;
  slug: string;
  count: number;
};

export function getBlogCategories(): BlogTaxonomy[] {
  const counts = new Map<string, BlogTaxonomy>();
  for (const post of getBlogPosts()) {
    const slug = slugify(post.category);
    const existing = counts.get(slug);
    if (existing) {
      existing.count += 1;
    } else {
      counts.set(slug, { name: post.category, slug, count: 1 });
    }
  }
  return [...counts.values()].sort(
    (a, b) => b.count - a.count || a.name.localeCompare(b.name),
  );
}

export function getBlogTags(): BlogTaxonomy[] {
  const counts = new Map<string, BlogTaxonomy>();
  for (const post of getBlogPosts()) {
    for (const tag of post.tags) {
      const slug = slugify(tag);
      const existing = counts.get(slug);
      if (existing) {
        existing.count += 1;
      } else {
        counts.set(slug, { name: tag, slug, count: 1 });
      }
    }
  }
  return [...counts.values()].sort(
    (a, b) => b.count - a.count || a.name.localeCompare(b.name),
  );
}
