import type { ReactNode } from "react";

/** Location-specific SEO fields for one service page. */
export type ServiceSeo = {
  title: string;
  description: string;
  keywords: string[];
};

/** Copy for the shared service hero band. */
export type ServiceHero = {
  title: string;
  description: string;
};

/** Copy for the closing CTA band (labels/links stay in code). */
export type ServiceCta = {
  heading: string;
  description: string;
  secondary?: { label: string; href: string };
};

export type ServiceFaq = {
  question: string;
  answer: string;
};

/**
 * Everything an admin can edit for one service × location.
 * `sections` is keyed by section id; missing keys fall back to the
 * component's own `DEFAULT_DATA`, so partial rows still render fully.
 */
export type ServicePageContent = {
  seo: ServiceSeo;
  hero: ServiceHero;
  cta: ServiceCta;
  faqs: ServiceFaq[];
  sections: Record<string, unknown>;
};

export type ServiceLocation = {
  slug: string;
  name: string;
};

export type ServiceRenderContext = {
  /** `null` on the base service URL (the Ambernath page). */
  location: ServiceLocation | null;
};

export type ServiceDefinition = {
  /** Stable key stored in `service_pages.service_key`, e.g. `web-services/search-engine-optimization`. */
  key: string;
  /** First URL segment, e.g. `web-services`. */
  category: string;
  /** Second URL segment, e.g. `search-engine-optimization`. */
  serviceSlug: string;
  /** Human label, matches the current JSON-LD breadcrumb name. */
  label: string;
  groupLabel: string;
  /** Base path without a location suffix. */
  baseHref: string;
  /** Code-side fallback content (today's hardcoded Ambernath page). */
  defaults: () => ServicePageContent;
  render: (content: ServicePageContent, ctx: ServiceRenderContext) => ReactNode;
};

/** Location slug served at the base service URL. Its location variant
 *  permanently redirects to the base URL to avoid duplicate content. */
export const BASE_LOCATION_SLUG = "ambernath";
