import type { IconType } from "react-icons";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";

export const FEED_IMAGE = {
  src: "https://images.unsplash.com/photo-1622782914767-404fb9ab3f57?auto=format&fit=crop&w=900&q=75",
  alt: "A hand holding a phone showing social reach analytics",
};

export type FeedPost = {
  platform: string;
  icon: IconType;
  title: string;
  description: string;
  handle: string;
  likes: string;
  hashtags: string[];
};

export const FEED_POSTS: FeedPost[] = [
  {
    platform: "Instagram",
    icon: FaInstagram,
    title: "Increased brand recognition",
    description:
      "A strategically planned presence that puts your brand at the forefront - expanding your voice until the right people see and hear you.",
    handle: "@ssensemedia",
    likes: "12.4k",
    hashtags: ["#BrandVoice", "#Reels"],
  },
  {
    platform: "YouTube",
    icon: FaYoutube,
    title: "Daily intake of engagements",
    description:
      "Content that starts discussions, creates connections and turns sporadic fans into devoted brand evangelists.",
    handle: "@ssensemedia",
    likes: "9.8k",
    hashtags: ["#Community", "#Video"],
  },
  {
    platform: "LinkedIn",
    icon: FaLinkedinIn,
    title: "Drive conversions",
    description:
      "Focused programs for website traffic, quality prospects and faster sales - with results you can point at.",
    handle: "S-Sense Media",
    likes: "6.2k",
    hashtags: ["#B2B", "#Leads"],
  },
  {
    platform: "Facebook",
    icon: FaFacebookF,
    title: "Permanent connections",
    description:
      "A vibrant community where customers feel important and heard - relationships that strengthen brand allegiance.",
    handle: "@ssensemedia",
    likes: "15.1k",
    hashtags: ["#Loyalty", "#Local"],
  },
];

/** mini-post content scrolling inside the phone mockup */
export type FeedSnippet = {
  handle: string;
  caption: string;
  likes: string;
};

export const PHONE_FEED: FeedSnippet[] = [
  {
    handle: "@ssensemedia",
    caption: "New campaign, same obsession 💥",
    likes: "1,204",
  },
  {
    handle: "@yourbrand",
    caption: "Behind the scenes of shoot day 🎬",
    likes: "3,892",
  },
  {
    handle: "@ssensemedia",
    caption: "This hook stopped the scroll ⤵️",
    likes: "845",
  },
  {
    handle: "@yourbrand",
    caption: "Before / after — full rebrand ✨",
    likes: "5,610",
  },
];

/** decorative timestamps + like counts for the comment thread */
export const DIFF_META: { time: string; likes: string }[] = [
  { time: "2h", likes: "128" },
  { time: "4h", likes: "96" },
  { time: "6h", likes: "214" },
  { time: "1d", likes: "73" },
];

/** hashtag ribbon words for CrossedRibbons */
export const HASHTAG_RIBBON: string[] = [
  "#BrandVoice",
  "#Reels",
  "#Community",
  "#ContentCalendar",
  "#Engagement",
];

export type Differentiator = {
  label: string;
  description: string;
};

export const DIFFERENTIATORS: Differentiator[] = [
  {
    label: "Strategically smart",
    description:
      "We probe far beyond “likes” - data-driven tactics that make sure every post has a purpose.",
  },
  {
    label: "Creative storytelling",
    description:
      "Material that speaks to your target audience and tells your story in a distinctive, memorable way.",
  },
  {
    label: "Expertise in paid advertising",
    description:
      "Social advertising campaigns that expand your audience and accomplish campaign goals.",
  },
  {
    label: "Measurable results",
    description:
      "We monitor and assess your presence, offering lucid insights that keep the return high.",
  },
];

export type ServiceItem = {
  title: string;
  description: string;
};

export const ADDITIONAL_SERVICES: ServiceItem[] = [
  {
    title: "Social media strategy development",
    description:
      "A successful road map for your social journey, built around your goals.",
  },
  {
    title: "Content creation and scheduling",
    description:
      "Captivating material that engages your audience and brings them back for more.",
  },
  {
    title: "Community management",
    description:
      "A vibrant virtual community where customers feel a sense of belonging.",
  },
  {
    title: "Social media advertising",
    description:
      "Targeted ads that expand your reach and meet campaign objectives.",
  },
  {
    title: "Social media analytics and reporting",
    description:
      "Thorough performance reports that track progress and surface insight.",
  },
];
