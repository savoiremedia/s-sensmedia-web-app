import { BiLogoGmail } from "react-icons/bi";
import { FaFacebook } from "react-icons/fa";
import { FiInstagram, FiLinkedin } from "react-icons/fi";
import { IoCall } from "react-icons/io5";

export type NavbarItem = {
  name: string;
  link?: string;
  subMenu?: NavbarItem[];
};

export const NAVBAR_MENU: NavbarItem[] = [
  { name: "Our Story", link: "/our-story" },

  {
    name: "Services",
    subMenu: [
      {
        name: "Business Services",
        subMenu: [
          {
            link: "/services/business-services/brand-management",
            name: "Branding",
          },
          {
            link: "/services/business-services/consultant",
            name: "Consultant",
          },
          {
            link: "/services/business-services/graphic-designing-&-video-editing",
            name: "Graphic Designing & Video Editing",
          },
        ],
      },
      {
        name: "Digital Marketing Services",
        subMenu: [
          {
            link: "/services/digital-marketing-services/affiliate-marketing",
            name: "Affiliate Marketing",
          },
          {
            link: "/services/digital-marketing-services/ecommerce-marketing",
            name: "E-commerce Marketing",
          },
          {
            link: "/services/digital-marketing-services/influencer-marketing",
            name: "Influencer Marketing",
          },
          {
            link: "/services/digital-marketing-services/paid-advertising",
            name: "Paid Advertising",
          },
          {
            link: "/services/digital-marketing-services/social-media-marketing",
            name: "Social Media Marketing",
          },
          {
            link: "/services/digital-marketing-services/social-media-optimization",
            name: "Social Media Optimization",
          },
        ],
      },
      {
        name: "Web Services",
        subMenu: [
          {
            link: "/services/web-services/designing-development",
            name: "Designing & Development",
          },
          {
            link: "/services/web-services/search-engine-marketing",
            name: "Search Engine Marketing",
          },
          {
            link: "/services/web-services/search-engine-optimization",
            name: "Search Engine Optimization",
          },
        ],
      },
    ],
  },
  {
    name: "Work With Us",
    subMenu: [
      { name: "Careers", link: "/work-with-us/careers" },
      { name: "Refer & Earn", link: "/work-with-us/refer-&-earn" },
      { name: "Team", link: "/work-with-us/meet-the-team" },
    ],
  },
  {
    name: "Portfolio",
    link: "/portfolio",
  },
  { name: "Blogs", link: "/blogs" },
  { name: "Contact Us", link: "/contact-us" },
  { name: "Privacy Policy", link: "/privacy-policy" },
  { name: "Terms and Conditions", link: "/terms-and-conditions" }
];

export const SOCIALS = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/ssensemedia",
    icon: FiInstagram,
  },
  {
    name: "LinkedIn",
    href: "https://in.linkedin.com/company/s-sensemedia",
    icon: FiLinkedin,
  },

  {
    name: "Facebook",
    href: "https://www.facebook.com/ssensemedia",
    icon: FaFacebook,
  },
  {
    name: "Mail",
    href: "#",
    icon: BiLogoGmail,
  },
  {
    name: "Phone",
    href: "tel:+918446661417",
    icon: IoCall,
  },
];
