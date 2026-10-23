import type { IconType } from "react-icons";
import { BiLogoGmail } from "react-icons/bi";
import { FiInstagram, FiLinkedin, FiTwitter } from "react-icons/fi";
import { IoCall } from "react-icons/io5";

export type SocialLink = {
  name: string;
  href: string;
  icon: IconType;
};

export type FeaturedLeader = {
  name: string;
  role: string;
  bio: string;
  highlights: string[];
  socials: SocialLink[];
  photo?: string;
  initials: string;
};

export type TeamMember = {
  name: string;
  role: string;
  email?: string;
  photo?: string;
  initials: string;
};

export const FEATURED_LEADER: FeaturedLeader = {
  name: "Pratham Pandey",
  role: "Founder & CEO",
  bio: "Pratham founded S-Sense Media to help ambitious brands punch above their weight online. He leads strategy and vision, and still reviews the first draft of every big campaign that leaves the studio.",
  highlights: [
    "8+ years building brands and performance campaigns",
    "Grew S-Sense Media from a two-person studio to a full team",
    "Obsessed with work that is both beautiful and measurable",
  ],
  socials: [
    { name: "LinkedIn", href: "https://www.linkedin.com/in/prathampandey142", icon: FiLinkedin },
    { name: "Mail", href: "mailto:pratham@savoiremedia.com", icon: BiLogoGmail },
    { name: "Instagram", href: "https://www.instagram.com/pandeypratham142", icon: FiInstagram },
    { name: "Phone", href: "tel:+919588667449", icon: IoCall },
  ],
  initials: "PP",
};

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Zara Khan",
    role: "Creative Director",
    email: "zara@s-sensemedia.com",
    initials: "ZK",
  },
  {
    name: "Rohan Patel",
    role: "Head of Performance",
    email: "rohan@s-sensemedia.com",
    initials: "RP",
  },
  {
    name: "Isha Sharma",
    role: "Social Media Lead",
    email: "isha@s-sensemedia.com",
    initials: "IS",
  },
  {
    name: "Kabir Singh",
    role: "Web Developer",
    email: "kabir@s-sensemedia.com",
    initials: "KS",
  },
  {
    name: "Meera Nair",
    role: "Content Strategist",
    email: "meera@s-sensemedia.com",
    initials: "MN",
  },
  {
    name: "Arjun Rao",
    role: "Graphic Designer",
    email: "arjun@s-sensemedia.com",
    initials: "AR",
  },
  {
    name: "Diya Kapoor",
    role: "Account Manager",
    email: "diya@s-sensemedia.com",
    initials: "DK",
  },
  {
    name: "Vikram Joshi",
    role: "SEO Specialist",
    email: "vikram@s-sensemedia.com",
    initials: "VJ",
  },
];
