import type { IconType } from "react-icons";
import {
  FiBookOpen,
  FiCalendar,
  FiClock,
  FiCoffee,
  FiHeart,
  FiHome,
} from "react-icons/fi";

export const CAREERS_EMAIL = "info@s-sensemedia.com";

export type JobType = "Full-time" | "Internship";

export type Job = {
  id: string;
  title: string;
  department: string;
  location: string;
  type: JobType;
  experience: string;
  description: string;
  responsibilities: string[];
};

export const OPEN_POSITIONS: Job[] = [
  {
    id: "social-media-executive",
    title: "Social Media Executive",
    department: "Digital Marketing",
    location: "Ambernath, Mumbai",
    type: "Full-time",
    experience: "0 – 2 years",
    description:
      "Plan and publish daily content across Instagram, Facebook and LinkedIn, engage with communities, and turn trends into measurable reach for our clients.",
    responsibilities: [
      "Own the content calendar for three or four client accounts and keep it a week ahead, not a day behind.",
      "Write captions, brief the designer, and publish across Instagram, Facebook and LinkedIn.",
      "Read the insights every Monday and tell the client what actually earned reach.",
    ],
  },
  {
    id: "seo-executive",
    title: "SEO Executive",
    department: "Digital Marketing",
    location: "Ambernath, Mumbai",
    type: "Full-time",
    experience: "0 – 2 years",
    description:
      "Run keyword research, on-page and technical SEO for client websites, track rankings, and turn search data into content opportunities.",
    responsibilities: [
      "Run keyword and competitor research that turns into a content plan, not a spreadsheet nobody opens.",
      "Fix on-page and technical issues: titles, schema, internal links, page speed.",
      "Track rankings and traffic in Search Console and GA4, and report what changed and why.",
    ],
  },
  {
    id: "graphic-designer",
    title: "Graphic Designer",
    department: "Creative",
    location: "Ambernath, Mumbai",
    type: "Full-time",
    experience: "1 – 3 years",
    description:
      "Design social media creatives, brand identities, ad collateral and short-form video edits for a varied roster of brands.",
    responsibilities: [
      "Design social creatives, ad sets and brand collateral across a varied client roster.",
      "Take a brief from concept to final files while keeping the brand system intact.",
      "Edit short-form video when a campaign needs motion, not just stills.",
    ],
  },
  {
    id: "web-developer",
    title: "Web Developer (Next.js)",
    department: "Technology",
    location: "Ambernath, Mumbai",
    type: "Full-time",
    experience: "1 – 3 years",
    description:
      "Build and maintain fast, accessible marketing websites with Next.js, Tailwind and headless CMS integrations for our clients.",
    responsibilities: [
      "Build marketing sites in Next.js and Tailwind that score well on Core Web Vitals.",
      "Wire up headless CMS content models so the team can publish without a developer.",
      "Handle responsive layout, accessibility, and the small details that make a site feel finished.",
    ],
  },
  {
    id: "performance-marketing-intern",
    title: "Performance Marketing Intern",
    department: "Digital Marketing",
    location: "Ambernath, Mumbai",
    type: "Internship",
    experience: "Freshers welcome",
    description:
      "Learn Meta and Google Ads hands-on: assist with campaign setup, monitoring and reporting under senior mentors. Paid, full-time internship.",
    responsibilities: [
      "Set up and monitor Meta and Google campaigns alongside a senior strategist.",
      "Pull weekly reports on spend, CTR and ROAS, and flag what is drifting.",
      "Learn the account structure, tracking and creative testing that make paid media work.",
    ],
  },
];

export type Benefit = {
  icon: IconType;
  title: string;
  description: string;
};

export const CAREER_BENEFITS: Benefit[] = [
  {
    icon: FiClock,
    title: "Flexible Hours",
    description:
      "Core hours with flexible start and end times, so the day fits around your life - not the other way round.",
  },
  {
    icon: FiHome,
    title: "Work From Home",
    description:
      "Hybrid working with designated work-from-home days every week, for everyone from interns to leads.",
  },
  {
    icon: FiBookOpen,
    title: "Learning Budget",
    description:
      "An annual budget for courses, conferences and certifications - we grow when you grow.",
  },
  {
    icon: FiHeart,
    title: "Health Cover",
    description:
      "Group medical insurance for you, so a rough week never turns into a rough year.",
  },
  {
    icon: FiCalendar,
    title: "Paid Leave",
    description:
      "Generous paid time off plus festival leave, because the best ideas need real breaks.",
  },
  {
    icon: FiCoffee,
    title: "Team Outings & Events",
    description:
      "Monthly outings, quarterly offsites and a very serious snacks programme.",
  },
];

export const CAREER_STATS = [
  { value: "25+", label: "Team members" },
  { value: "100+", label: "Brands served" },
  { value: "5+", label: "Years in business" },
  { value: `${OPEN_POSITIONS.length}`, label: "Open roles right now" },
];
