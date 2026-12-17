"use server";

import { and, eq, ne } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { SERVICES } from "@/lib/constant/services";
import { db } from "@/lib/db";
import { locationSeo, locations, locationServices } from "@/lib/db/schema";
import { requireUser } from "./auth";
import {
  locationFormSchema,
  type SaveLocationInput,
  seoFormSchema,
} from "./schema";

export type SaveResult =
  | { ok: true; id: string; slug: string }
  | { ok: false; error: string };

export type SaveSeoResult =
  | { ok: true }
  | { ok: false; error: string };

/**
 * Location pages are rendered from these paths, so every mutation refreshes
 * them plus the parent service pages (they link to their locations).
 */
function revalidateLocations() {
  revalidatePath("/");
  revalidatePath("/sitemap.xml");
  revalidatePath("/admin/locations");
  revalidatePath("/admin/locations/[id]", "page");
  revalidatePath("/services/[category]/[service]/[location]", "page");
  for (const service of SERVICES) {
    revalidatePath(service.path);
  }
}

const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function saveLocation(
  input: SaveLocationInput,
): Promise<SaveResult> {
  const user = await requireUser();
  if (!user) {
    return {
      ok: false,
      error:
        "Your session expired or could not be verified. Sign in again and retry.",
    };
  }

  const parsed = locationFormSchema.safeParse({
    name: input.name,
    slug: input.slug,
    serviceSlugs: input.serviceSlugs,
  });
  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? "Invalid form",
    };
  }
  const data = parsed.data;

  const clash = await db
    .select({ id: locations.id })
    .from(locations)
    .where(
      and(
        eq(locations.slug, data.slug),
        input.id ? ne(locations.id, input.id) : undefined,
      ),
    )
    .limit(1);
  if (clash.length > 0) {
    return { ok: false, error: "That slug is already used by another location." };
  }

  let id = input.id ?? null;
  if (id && !UUID_RE.test(id)) {
    return { ok: false, error: "Invalid location id." };
  }

  if (id) {
    await db
      .update(locations)
      .set({ name: data.name, slug: data.slug })
      .where(eq(locations.id, id));
  } else {
    const [created] = await db
      .insert(locations)
      .values({ name: data.name, slug: data.slug })
      .returning({ id: locations.id });
    id = created?.id ?? null;
    if (!id) return { ok: false, error: "Could not create the location." };
  }

  // Republish the service set: clear + rewrite the membership rows.
  const locationId = id;
  await db
    .delete(locationServices)
    .where(eq(locationServices.locationId, locationId));
  await db.insert(locationServices).values(
    data.serviceSlugs.map((serviceSlug) => ({ locationId, serviceSlug })),
  );

  revalidateLocations();
  return { ok: true, id: locationId, slug: data.slug };
}

export async function deleteLocation(
  formData: FormData,
): Promise<SaveResult> {
  const user = await requireUser();
  if (!user) {
    return {
      ok: false,
      error:
        "Your session expired or could not be verified. Sign in again and retry.",
    };
  }

  const id = String(formData.get("id") ?? "");
  if (!UUID_RE.test(id)) {
    return { ok: false, error: "Invalid location id." };
  }

  // location_services / location_seo cascade on delete.
  await db.delete(locations).where(eq(locations.id, id));

  revalidateLocations();
  return { ok: true, id, slug: "" };
}

/**
 * Saves the per service×location SEO rows in one shot: rows with any filled
 * field are upserted, fully empty rows are dropped (→ template fallback).
 */
export async function saveLocationSeo(
  input: { locationId: string; entries: unknown },
): Promise<SaveSeoResult> {
  const user = await requireUser();
  if (!user) {
    return {
      ok: false,
      error:
        "Your session expired or could not be verified. Sign in again and retry.",
    };
  }

  const parsed = seoFormSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? "Invalid SEO form",
    };
  }
  const { locationId, entries } = parsed.data;

  const [exists] = await db
    .select({ id: locations.id })
    .from(locations)
    .where(eq(locations.id, locationId))
    .limit(1);
  if (!exists) return { ok: false, error: "Location not found." };

  for (const entry of entries) {
    const isEmpty =
      !entry.metaTitle &&
      !entry.metaDescription &&
      !entry.keywords &&
      !entry.canonicalUrl;

    if (isEmpty) {
      await db
        .delete(locationSeo)
        .where(
          and(
            eq(locationSeo.locationId, locationId),
            eq(locationSeo.serviceSlug, entry.serviceSlug),
          ),
        );
      continue;
    }

    await db
      .insert(locationSeo)
      .values({
        locationId,
        serviceSlug: entry.serviceSlug,
        metaTitle: entry.metaTitle || null,
        metaDescription: entry.metaDescription || null,
        keywords: entry.keywords || null,
        canonicalUrl: entry.canonicalUrl || null,
      })
      .onConflictDoUpdate({
        target: [locationSeo.locationId, locationSeo.serviceSlug],
        set: {
          metaTitle: entry.metaTitle || null,
          metaDescription: entry.metaDescription || null,
          keywords: entry.keywords || null,
          canonicalUrl: entry.canonicalUrl || null,
        },
      });
  }

  revalidateLocations();
  return { ok: true };
}
