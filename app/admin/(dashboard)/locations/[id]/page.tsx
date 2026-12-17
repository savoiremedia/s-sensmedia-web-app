import { eq } from "drizzle-orm";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { locationSeo, locations, locationServices } from "@/lib/db/schema";
import LocationForm from "../_components/LocationForm";
import LocationSeoEditor, { type SeoInitial } from "../_components/LocationSeoEditor";

export const metadata: Metadata = {
  title: "Edit location — S-Sense Media",
  robots: { index: false, follow: false },
};

/** Blocks until the DB lookup finishes so a bad id answers 404, not 200. */
export const instant = false;

type Params = Promise<{ id: string }>;
const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export default async function EditLocationPage({ params }: { params: Params }) {
  const { id } = await params;
  if (!UUID_RE.test(id)) notFound();

  const [location] = await db
    .select()
    .from(locations)
    .where(eq(locations.id, id))
    .limit(1);
  if (!location) notFound();

  const [assigned, seoRows] = await Promise.all([
    db
      .select({ serviceSlug: locationServices.serviceSlug })
      .from(locationServices)
      .where(eq(locationServices.locationId, id)),
    db
      .select({
        serviceSlug: locationSeo.serviceSlug,
        metaTitle: locationSeo.metaTitle,
        metaDescription: locationSeo.metaDescription,
        keywords: locationSeo.keywords,
        canonicalUrl: locationSeo.canonicalUrl,
      })
      .from(locationSeo)
      .where(eq(locationSeo.locationId, id)),
  ]);

  const serviceSlugs = assigned.map((row) => row.serviceSlug);
  const initialSeo: SeoInitial[] = seoRows.map((row) => ({
    serviceSlug: row.serviceSlug,
    metaTitle: row.metaTitle ?? "",
    metaDescription: row.metaDescription ?? "",
    keywords: row.keywords ?? "",
    canonicalUrl: row.canonicalUrl ?? "",
  }));

  return (
    <div className="grid gap-8">
      <div>
        <Link
          href="/admin/locations"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-[#132B3F]/55 transition-colors hover:text-[#132B3F]"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          Locations
        </Link>
        <p className="mt-4 text-xs font-bold tracking-[0.2em] text-[#FF8A5C] uppercase">
          SEO
        </p>
        <h1 className="mt-2 text-[clamp(1.9rem,4vw,2.75rem)] leading-none font-black tracking-tight text-[#132B3F]">
          {location.name}
        </h1>
        <p className="mt-2 text-sm text-[#132B3F]/55">
          /services/&lt;category&gt;/&lt;service&gt;/{location.slug}
        </p>
      </div>

      <div className="max-w-3xl rounded-3xl border border-[#132B3F]/8 bg-white p-5 sm:p-7">
        <LocationForm
          initial={{
            id: location.id,
            name: location.name,
            slug: location.slug,
            serviceSlugs,
          }}
        />
      </div>

      <LocationSeoEditor
        locationId={location.id}
        locationName={location.name}
        locationSlug={location.slug}
        services={serviceSlugs}
        initial={initialSeo}
      />
    </div>
  );
}
