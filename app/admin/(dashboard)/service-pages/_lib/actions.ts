"use server";

import { and, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { locations, servicePages } from "@/lib/db/schema";
import { listServiceDefinitions } from "@/lib/services/registry";
import { requireUser } from "./auth";

function formValue(formData: FormData, key: string): string | null {
  const value = formData.get(key);
  if (typeof value !== "string") return null;
  return value;
}

export async function addLocation(formData: FormData): Promise<void> {
  const user = await requireUser();
  if (!user) return;

  const name = (formValue(formData, "name") ?? "").trim();
  const slug = (formValue(formData, "slug") ?? "").trim().toLowerCase();
  if (!name || !slug) return;
  if (!/^[a-z0-9-]+$/.test(slug)) return;

  const existing = await db
    .select({ id: locations.id })
    .from(locations)
    .where(eq(locations.slug, slug))
    .limit(1);
  if (existing.length > 0) return;

  await db.insert(locations).values({ name, slug });
  revalidatePath("/admin/service-pages");
}

export async function createServicePage(formData: FormData): Promise<void> {
  const user = await requireUser();
  if (!user) return;

  const serviceKey = formValue(formData, "serviceKey");
  const locationId = formValue(formData, "locationId");
  if (!serviceKey || !locationId) return;

  const def = listServiceDefinitions().find((d) => d.key === serviceKey);
  if (!def) return;

  const loc = await db
    .select({ id: locations.id })
    .from(locations)
    .where(eq(locations.id, locationId))
    .limit(1);
  if (loc.length === 0) return;

  const clash = await db
    .select({ id: servicePages.id })
    .from(servicePages)
    .where(
      and(
        eq(servicePages.serviceKey, serviceKey),
        eq(servicePages.locationId, locationId),
      ),
    )
    .limit(1);
  if (clash.length > 0) return;

  await db.insert(servicePages).values({
    locationId,
    serviceKey,
    status: "draft",
    content: def.defaults(),
  });
  revalidatePath("/admin/service-pages");
  revalidatePath("/sitemap.xml");
}

export async function setServicePageStatus(formData: FormData): Promise<void> {
  const user = await requireUser();
  if (!user) return;

  const id = formValue(formData, "id");
  const status = formValue(formData, "status");
  if (!id || (status !== "draft" && status !== "published")) return;

  if (status === "published") {
    await db
      .update(servicePages)
      .set({ status: "published", publishedAt: new Date() })
      .where(eq(servicePages.id, id));
  } else {
    await db
      .update(servicePages)
      .set({ status: "draft", publishedAt: null })
      .where(eq(servicePages.id, id));
  }
  revalidatePath("/admin/service-pages");
  revalidatePath("/sitemap.xml");
}

export async function deleteServicePage(formData: FormData): Promise<void> {
  const user = await requireUser();
  if (!user) return;

  const id = formValue(formData, "id");
  if (!id) return;

  await db.delete(servicePages).where(eq(servicePages.id, id));
  revalidatePath("/admin/service-pages");
  revalidatePath("/sitemap.xml");
}

export async function deleteLocation(formData: FormData): Promise<void> {
  const user = await requireUser();
  if (!user) return;

  const id = formValue(formData, "id");
  if (!id) return;

  await db.delete(locations).where(eq(locations.id, id));
  revalidatePath("/admin/service-pages");
  revalidatePath("/sitemap.xml");
}
