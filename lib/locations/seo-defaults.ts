import type { ServiceDef } from "@/lib/constant/services";

/**
 * Default SEO templates for location pages — pure functions with no DB
 * imports so the admin (client) editor and the public pages can share them.
 * Blank admin fields fall back to these.
 */

export function defaultMetaTitle(service: ServiceDef, locationName: string) {
  return `${service.label} Company in ${locationName} | Best ${service.label} in ${locationName}`;
}

export function defaultMetaDescription(
  service: ServiceDef,
  locationName: string,
) {
  return `S-Sense Media is the best ${service.label.toLowerCase()} company in ${locationName} - proven strategy, transparent reporting and end-to-end delivery. Book a free consultation.`;
}

export function defaultKeywords(service: ServiceDef, locationName: string) {
  return [
    `${service.label} in ${locationName}`,
    `${service.label} company in ${locationName}`,
    `best ${service.label} company in ${locationName}`,
    locationName,
  ];
}
