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
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/prathampandey142",
      icon: FiLinkedin,
    },
    {
      name: "Mail",
      href: "mailto:pratham@savoiremedia.com",
      icon: BiLogoGmail,
    },
    {
      name: "Instagram",
      href: "https://www.instagram.com/pandeypratham142",
      icon: FiInstagram,
    },
    { name: "Phone", href: "tel:+919588667449", icon: IoCall },
  ],
  initials: "PP",
};

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Mayuri Chaudhury",
    role: "Digital Head",
    email: "mayuri@savoiremedia.com",
    initials: "MC",
    photo: "/assets/mayuri-chaudhary.webp",
  },
  {
    name: "Sagar Shah",
    role: "Full Stack Developer",
    email: "sagar@savoiremedia.com",
    initials: "SS",
    photo: "/assets/sagar-shah.webp",
  },
  {
    name: "Mansi Yadav",
    role: "Performance Marketing",
    email: "manshi@savoiremedia.com",
    initials: "MY",
    photo: "/assets/mansiyadav.webp",
  },
  {
    name: "Bhargav Kalan",
    role: "Video Editior",
    email: "bhargav@savoiremedia.com",
    initials: "BK",
    photo: "/assets/bhargavkalan.webp",
  },
  {
    name: "Tiya Tiwari",
    role: "SEO Executive",
    email: "tiya@savoiremedia.com",
    initials: "TT",
    photo: "/assets/tiyatiwari.webp",
  },
];
