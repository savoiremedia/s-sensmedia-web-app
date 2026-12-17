/**
 * Registry of the 12 public service pages. Single source of truth for the
 * location feature: admin checkboxes, location-page validation, sitemap.
 *
 * `slug` is what the DB stores (location_services / location_seo.service_slug).
 * `path` is the canonical (default-location) URL.
 */
export type ServiceDef = {
  slug: string;
  label: string;
  category: "business-services" | "digital-marketing-services" | "web-services";
  path: string;
};

export const SERVICE_CATEGORIES: {
  slug: ServiceDef["category"];
  label: string;
}[] = [
  { slug: "business-services", label: "Business Services" },
  { slug: "digital-marketing-services", label: "Digital Marketing Services" },
  { slug: "web-services", label: "Web Services" },
];

export const SERVICES: ServiceDef[] = [
  {
    slug: "brand-management",
    label: "Brand Management",
    category: "business-services",
    path: "/services/business-services/brand-management",
  },
  {
    slug: "consultant",
    label: "Business Consultant",
    category: "business-services",
    path: "/services/business-services/consultant",
  },
  {
    slug: "graphic-designing-&-video-editing",
    label: "Graphic Designing & Video Editing",
    category: "business-services",
    path: "/services/business-services/graphic-designing-&-video-editing",
  },
  {
    slug: "affiliate-marketing",
    label: "Affiliate Marketing",
    category: "digital-marketing-services",
    path: "/services/digital-marketing-services/affiliate-marketing",
  },
  {
    slug: "ecommerce-marketing",
    label: "E-commerce Marketing",
    category: "digital-marketing-services",
    path: "/services/digital-marketing-services/ecommerce-marketing",
  },
  {
    slug: "influencer-marketing",
    label: "Influencer Marketing",
    category: "digital-marketing-services",
    path: "/services/digital-marketing-services/influencer-marketing",
  },
  {
    slug: "paid-advertising",
    label: "Paid Advertising",
    category: "digital-marketing-services",
    path: "/services/digital-marketing-services/paid-advertising",
  },
  {
    slug: "social-media-marketing",
    label: "Social Media Marketing",
    category: "digital-marketing-services",
    path: "/services/digital-marketing-services/social-media-marketing",
  },
  {
    slug: "social-media-optimization",
    label: "Social Media Optimization",
    category: "digital-marketing-services",
    path: "/services/digital-marketing-services/social-media-optimization",
  },
  {
    slug: "designing-development",
    label: "Designing & Development",
    category: "web-services",
    path: "/services/web-services/designing-development",
  },
  {
    slug: "search-engine-marketing",
    label: "Search Engine Marketing",
    category: "web-services",
    path: "/services/web-services/search-engine-marketing",
  },
  {
    slug: "search-engine-optimization",
    label: "Search Engine Optimization",
    category: "web-services",
    path: "/services/web-services/search-engine-optimization",
  },
];

export const SERVICE_SLUGS: string[] = SERVICES.map((service) => service.slug);

export function getService(slug: string): ServiceDef | undefined {
  return SERVICES.find((service) => service.slug === slug);
}

/** "/services/web-services/seo" + "thane" → location URL for that service. */
export function getLocationPath(service: ServiceDef, locationSlug: string) {
  return `${service.path}/${locationSlug}`;
}
