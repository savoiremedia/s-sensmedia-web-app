import "server-only";

import { and, eq } from "drizzle-orm";
import { connection } from "next/server";
import { cache } from "react";
import { db } from "@/lib/db";
import { locations, servicePages } from "@/lib/db/schema";
import type {
  ServiceDefinition,
  ServiceLocation,
  ServicePageContent,
} from "./types";
import { BASE_LOCATION_SLUG } from "./types";

type PublishedPageRow = {
  location: ServiceLocation;
  content: ServicePageContent | null;
};

/**
 * Raw lookup for a published service × location row. Deduped per request so
 * `generateMetadata` and the page body share one query, and marked dynamic
 * via `connection()` (Cache Components). Any data-layer failure resolves to
 * `undefined`: the base page falls back to code defaults and a location URL
 * answers 404, mirroring `lib/blogs/public.ts`.
 */
const fetchPublishedPage = cache(
  async (
    serviceKey: string,
    locationSlug: string,
  ): Promise<PublishedPageRow | undefined> => {
    await connection();
    try {
      const rows = await db
        .select({
          content: servicePages.content,
          slug: locations.slug,
          name: locations.name,
        })
        .from(servicePages)
        .innerJoin(locations, eq(servicePages.locationId, locations.id))
        .where(
          and(
            eq(servicePages.serviceKey, serviceKey),
            eq(locations.slug, locationSlug),
            eq(servicePages.status, "published"),
          ),
        )
        .limit(1);
      const row = rows[0];
      if (!row) return undefined;
      return {
        location: { slug: row.slug, name: row.name },
        content: row.content,
      };
    } catch {
      return undefined;
    }
  },
);

/** Overlay a stored snapshot on the code defaults so partial or older rows
 *  still render every section (sections fall back to component defaults). */
export function mergeServiceContent(
  defaults: ServicePageContent,
  stored: ServicePageContent | null | undefined,
): ServicePageContent {
  if (!stored) return defaults;
  return {
    seo: { ...defaults.seo, ...stored.seo },
    hero: { ...defaults.hero, ...stored.hero },
    cta: { ...defaults.cta, ...stored.cta },
    faqs: stored.faqs?.length ? stored.faqs : defaults.faqs,
    sections: { ...defaults.sections, ...stored.sections },
  };
}

/** Content for the base service URL: the published Ambernath row when one
 *  exists, otherwise the definition's code defaults. Never fails. */
export async function loadBaseServiceContent(
  def: ServiceDefinition,
): Promise<ServicePageContent> {
  const page = await fetchPublishedPage(def.key, BASE_LOCATION_SLUG);
  return mergeServiceContent(def.defaults(), page?.content);
}

/** Published location page, or `undefined` when the location is unknown or
 *  not published — callers translate that into `notFound()`. */
export async function loadLocationServicePage(
  def: ServiceDefinition,
  locationSlug: string,
): Promise<
  { location: ServiceLocation; content: ServicePageContent } | undefined
> {
  const page = await fetchPublishedPage(def.key, locationSlug);
  if (!page) return undefined;
  return {
    location: page.location,
    content: mergeServiceContent(def.defaults(), page.content),
  };
}

/** Every published service × location pair, for the sitemap. Resilient to
 *  database failures (returns an empty list instead of failing the build). */
export async function listPublishedServiceLocations(): Promise<
  Array<{ serviceKey: string; locationSlug: string }>
> {
  await connection();
  try {
    const rows = await db
      .select({
        serviceKey: servicePages.serviceKey,
        locationSlug: locations.slug,
      })
      .from(servicePages)
      .innerJoin(locations, eq(servicePages.locationId, locations.id))
      .where(eq(servicePages.status, "published"));
    return rows;
  } catch {
    return [];
  }
}
