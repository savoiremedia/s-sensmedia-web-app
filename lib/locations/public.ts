import { and, eq } from "drizzle-orm";
import type { Metadata } from "next";
import { openGraphPage, twitterPage } from "@/app/(website)/_lib/meta";
import { getLocationPath, SERVICES, type ServiceDef } from "@/lib/constant/services";
import { db } from "@/lib/db";
import { locationSeo, locations, locationServices } from "@/lib/db/schema";

export {
  defaultKeywords,
  defaultMetaDescription,
  defaultMetaTitle,
} from "./seo-defaults";
import {
  defaultKeywords,
  defaultMetaDescription,
  defaultMetaTitle,
} from "./seo-defaults";

/**
 * Public reads for location pages (server-only). Kept separate from the admin
 * actions so the website never pulls in admin code.
 */

export type SeoRow = {
  metaTitle: string | null;
  metaDescription: string | null;
  keywords: string | null;
  canonicalUrl: string | null;
};

export type LocationPageData = {
  name: string;
  slug: string;
  seo: SeoRow | null;
};

/**
 * Resolves a location page: the location must exist *and* be assigned to the
 * service. Returns undefined → caller answers 404.
 */
export async function getLocationPageData(
  serviceSlug: string,
  locationSlug: string,
): Promise<LocationPageData | undefined> {
  const [row] = await db
    .select({
      name: locations.name,
      slug: locations.slug,
      metaTitle: locationSeo.metaTitle,
      metaDescription: locationSeo.metaDescription,
      keywords: locationSeo.keywords,
      canonicalUrl: locationSeo.canonicalUrl,
    })
    .from(locations)
    .innerJoin(
      locationServices,
      eq(locationServices.locationId, locations.id),
    )
    .leftJoin(
      locationSeo,
      and(
        eq(locationSeo.locationId, locations.id),
        eq(locationSeo.serviceSlug, serviceSlug),
      ),
    )
    .where(
      and(
        eq(locations.slug, locationSlug),
        eq(locationServices.serviceSlug, serviceSlug),
      ),
    )
    .limit(1);

  if (!row) return undefined;
  const { metaTitle, metaDescription, keywords, canonicalUrl } = row;
  const hasSeo =
    metaTitle !== null ||
    metaDescription !== null ||
    keywords !== null ||
    canonicalUrl !== null;
  return {
    name: row.name,
    slug: row.slug,
    seo: hasSeo ? { metaTitle, metaDescription, keywords, canonicalUrl } : null,
  };
}

/** Published location slugs for one service — used by generateStaticParams. */
export async function getLocationSlugsForService(
  serviceSlug: string,
): Promise<string[]> {
  const rows = await db
    .select({ slug: locations.slug })
    .from(locations)
    .innerJoin(
      locationServices,
      eq(locationServices.locationId, locations.id),
    )
    .where(eq(locationServices.serviceSlug, serviceSlug));
  return rows.map((row) => row.slug);
}

/** Locations published for a service — used by the "Locations we serve" block. */
export async function getLocationsForService(
  serviceSlug: string,
): Promise<{ name: string; slug: string }[]> {
  const rows = await db
    .select({ name: locations.name, slug: locations.slug })
    .from(locations)
    .innerJoin(
      locationServices,
      eq(locationServices.locationId, locations.id),
    )
    .where(eq(locationServices.serviceSlug, serviceSlug))
    .orderBy(locations.name);
  return rows;
}

/** All published location×service pairs — used by the sitemap. */
export async function getAllLocationPairs(): Promise<
  { service: ServiceDef; locationSlug: string }[]
> {
  const rows = await db
    .select({ slug: locations.slug, serviceSlug: locationServices.serviceSlug })
    .from(locations)
    .innerJoin(
      locationServices,
      eq(locationServices.locationId, locations.id),
    );
  return rows.flatMap((row) => {
    const service = SERVICES_BY_SLUG.get(row.serviceSlug);
    return service ? [{ service, locationSlug: row.slug }] : [];
  });
}

const SERVICES_BY_SLUG = new Map(SERVICES.map((s) => [s.slug, s]));

/** Metadata for a location page: admin SEO row → template fallbacks. */
export function buildLocationMetadata(opts: {
  service: ServiceDef;
  locationName: string;
  locationSlug: string;
  seo?: SeoRow | null;
}): Metadata {
  const { service, locationName, locationSlug, seo } = opts;
  const title = seo?.metaTitle?.trim() || defaultMetaTitle(service, locationName);
  const description =
    seo?.metaDescription?.trim() ||
    defaultMetaDescription(service, locationName);
  const keywordList = seo?.keywords?.trim()
    ? seo.keywords
        .split(",")
        .map((k) => k.trim())
        .filter(Boolean)
    : defaultKeywords(service, locationName);
  const path = getLocationPath(service, locationSlug);
  const canonical = seo?.canonicalUrl?.trim() || path;

  return {
    title,
    description,
    keywords: keywordList,
    alternates: { canonical },
    openGraph: openGraphPage({ title, description, url: path }),
    twitter: twitterPage({ title, description }),
  };
}
