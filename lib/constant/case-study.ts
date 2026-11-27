import type { ServiceCount } from "@/lib/constant/portfolio";

export const STACK_BASE_REM = 7;
export const STACK_STEP_REM = 0.25;

export const INK_STYLES = [
  "bg-primary text-primary-foreground",
  "bg-[#FFD84D] text-[#132B3F]",
  "bg-[#FF8A5C] text-white",
] as const;

export type TabInkTheme = {
  accent: string;
  border: string;
  statColor: string;
  statColor2: string;
  ctaBg: string;
  ctaHover: string;
  ctaText: string;
  badgeBg: string;
  badgeText: string;
};

export const TAB_INKS: TabInkTheme[] = [
  {
    accent: "text-[#FF8A5C]",
    border: "group-hover:border-[#FF8A5C]/60",
    statColor: "#FFD84D",
    statColor2: "#FF8A5C",
    ctaBg: "bg-[#FFF4DE]",
    ctaHover: "hover:bg-[#FFD84D]",
    ctaText: "text-[#132B3F]",
    badgeBg: "bg-[#FF8A5C]/20",
    badgeText: "text-[#FF8A5C]",
  },
  {
    accent: "text-[#FFD84D]",
    border: "group-hover:border-[#FFD84D]/60",
    statColor: "#FF8A5C",
    statColor2: "#FFD84D",
    ctaBg: "bg-[#FFF4DE]",
    ctaHover: "hover:bg-[#FF8A5C]",
    ctaText: "text-[#132B3F]",
    badgeBg: "bg-[#FFD84D]/20",
    badgeText: "text-[#FFD84D]",
  },
  {
    accent: "text-primary",
    border: "group-hover:border-primary/60",
    statColor: "#FFD84D",
    statColor2: "#FF8A5C",
    ctaBg: "bg-primary",
    ctaHover: "hover:bg-primary/90",
    ctaText: "text-primary-foreground",
    badgeBg: "bg-primary/20",
    badgeText: "text-primary",
  },
  {
    accent: "text-[#FFF4DE]",
    border: "group-hover:border-[#FFF4DE]/60",
    statColor: "#FF8A5C",
    statColor2: "#FFD84D",
    ctaBg: "bg-[#FFF4DE]",
    ctaHover: "hover:bg-[#FFD84D]",
    ctaText: "text-[#132B3F]",
    badgeBg: "bg-[#FFF4DE]/20",
    badgeText: "text-[#132B3F]",
  },
] as const;

export type CategoryFilter = {
  id: string;
  label: string;
  services?: string[];
};

export const CATEGORIES: CategoryFilter[] = [
  { id: "all", label: "All Case Files" },
  {
    id: "search-marketing",
    label: "Search & Paid Ads",
    services: ["search-engine-marketing", "paid-advertising"],
  },
  {
    id: "social-media",
    label: "Social & Influencer",
    services: [
      "social-media-marketing",
      "influencer-marketing",
      "social-media-optimization",
    ],
  },
  {
    id: "ecommerce",
    label: "E-Commerce Funnels",
    services: ["e-commerce-marketing", "affiliate-marketing"],
  },
  {
    id: "branding",
    label: "Brand & Creative",
    services: ["branding", "graphic-designing-video-editing", "consultant"],
  },
  {
    id: "web-dev",
    label: "Web & Development",
    services: ["designing-development", "search-engine-optimization"],
  },
];

export function getCategoryLabel(id: string): string {
  return CATEGORIES.find((c) => c.id === id)?.label ?? "Case Files";
}

export function getCategoryServices(id: string): string[] | undefined {
  return CATEGORIES.find((c) => c.id === id)?.services;
}

export interface SectionWithDepth {
  id: string;
  label: string;
  projects: import("@/lib/constant/portfolio").Project[];
  startIndex: number;
  count: number;
}

export function buildSections(
  projects: import("@/lib/constant/portfolio").Project[],
  activeCategory: string,
): SectionWithDepth[] {
  const { getServicesWithCounts } = require("@/lib/constant/portfolio");

  if (activeCategory === "all") {
    const servicesWithCounts = getServicesWithCounts().filter(
      (s: ServiceCount) => s.count > 0,
    );
    let cardsBefore = 0;
    return servicesWithCounts.map((service: ServiceCount) => {
      const serviceProjects = projects.filter(
        (p) => p.service === service.slug,
      );
      const start = cardsBefore;
      cardsBefore += serviceProjects.length;
      return {
        id: service.slug,
        label: service.name,
        projects: serviceProjects,
        startIndex: start,
        count: service.count,
      };
    });
  } else {
    return [
      {
        id: activeCategory,
        label: getCategoryLabel(activeCategory),
        projects,
        startIndex: 0,
        count: projects.length,
      },
    ];
  }
}
