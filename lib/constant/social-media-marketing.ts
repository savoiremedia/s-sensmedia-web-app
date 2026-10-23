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
};

export const FEED_POSTS: FeedPost[] = [
  {
    platform: "Instagram",
    icon: FaInstagram,
    title: "Increased brand recognition",
    description:
      "A strategically planned presence that puts your brand at the forefront - expanding your voice until the right people see and hear you.",
  },
  {
    platform: "YouTube",
    icon: FaYoutube,
    title: "Daily intake of engagements",
    description:
      "Content that starts discussions, creates connections and turns sporadic fans into devoted brand evangelists.",
  },
  {
    platform: "LinkedIn",
    icon: FaLinkedinIn,
    title: "Drive conversions",
    description:
      "Focused programs for website traffic, quality prospects and faster sales - with results you can point at.",
  },
  {
    platform: "Facebook",
    icon: FaFacebookF,
    title: "Permanent connections",
    description:
      "A vibrant community where customers feel important and heard - relationships that strengthen brand allegiance.",
  },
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
