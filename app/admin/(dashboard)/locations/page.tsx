import { count, eq, ilike } from "drizzle-orm";
import { MapPin, Plus } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { SERVICES } from "@/lib/constant/services";
import { db } from "@/lib/db";
import { locationSeo, locations, locationServices } from "@/lib/db/schema";
import DeleteLocationForm from "./_components/DeleteLocationForm";

export const metadata: Metadata = {
  title: "Locations — S-Sense Media",
  robots: { index: false, follow: false },
};

/** Reads searchParams + DB on every request (same as blog-management). */
export const instant = false;

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

export default async function LocationsPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const raw = await searchParams;
  const q = (typeof raw.q === "string" ? raw.q : "").trim();

  const rows = await db
    .select({ id: locations.id, name: locations.name, slug: locations.slug })
    .from(locations)
    .where(q ? ilike(locations.name, `%${q}%`) : undefined)
    .orderBy(locations.name);

  const serviceCounts = await db
    .select({ locationId: locationServices.locationId, n: count() })
    .from(locationServices)
    .groupBy(locationServices.locationId);
  const seoCounts = await db
    .select({ locationId: locationSeo.locationId, n: count() })
    .from(locationSeo)
    .groupBy(locationSeo.locationId);

  const serviceCountBy = new Map(serviceCounts.map((r) => [r.locationId, r.n]));
  const seoCountBy = new Map(seoCounts.map((r) => [r.locationId, r.n]));

  const assignedByLocation = new Map<string, string[]>();
  if (rows.length > 0) {
    const assigned = await db
      .select({
        locationId: locationServices.locationId,
        serviceSlug: locationServices.serviceSlug,
      })
      .from(locationServices);
    for (const row of assigned) {
      const list = assignedByLocation.get(row.locationId) ?? [];
      list.push(row.serviceSlug);
      assignedByLocation.set(row.locationId, list);
    }
  }

  const labelFor = (slug: string) =>
    SERVICES.find((service) => service.slug === slug)?.label ?? slug;

  return (
    <div className="grid gap-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold tracking-[0.2em] text-[#FF8A5C] uppercase">
            SEO
          </p>
          <h1 className="mt-2 text-[clamp(1.9rem,4vw,2.75rem)] leading-none font-black tracking-tight text-[#132B3F]">
            Locations
          </h1>
          <p className="mt-2 text-sm text-[#132B3F]/55">
            {rows.length === 0
              ? "No locations yet"
              : `${rows.length} ${rows.length === 1 ? "location" : "locations"}`}
            {q ? ` matching “${q}”` : ""} — each one publishes per-service
            pages under /services/…
          </p>
        </div>
        <Link
          href="/admin/locations/new"
          className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#132B3F] px-5 text-sm font-bold tracking-[0.1em] text-[#FFF4DE] uppercase transition-colors hover:bg-[#FF8A5C] outline-none focus-visible:ring-2 focus-visible:ring-[#132B3F]/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F4EC]"
        >
          <Plus aria-hidden="true" className="size-4" />
          New location
        </Link>
      </div>

      <form method="GET" className="flex gap-2">
        <input
          type="search"
          name="q"
          defaultValue={q}
          placeholder="Search locations…"
          className="h-11 w-full max-w-xs rounded-xl border border-[#132B3F]/12 bg-white px-3.5 text-sm text-[#132B3F] placeholder:text-[#132B3F]/40 focus:border-[#132B3F]/40 focus:ring-2 focus:ring-[#132B3F]/15 outline-none"
        />
        <button
          type="submit"
          className="h-11 rounded-xl border border-[#132B3F]/15 bg-white px-4 text-sm font-bold text-[#132B3F] transition-colors hover:bg-[#132B3F]/5"
        >
          Search
        </button>
      </form>

      {rows.length === 0 ? (
        <div className="grid justify-items-start gap-3 rounded-3xl border border-dashed border-[#132B3F]/20 bg-white p-7">
          <p className="font-black text-[#132B3F]">
            {q ? "No locations match your search" : "No locations yet"}
          </p>
          <p className="max-w-[52ch] text-sm leading-relaxed text-[#132B3F]/60">
            {q
              ? "Try a different search term, or clear it to see everything."
              : "Add a city or area to publish location-targeted service pages with their own SEO."}
          </p>
          <Link
            href={q ? "/admin/locations" : "/admin/locations/new"}
            className="mt-1 inline-flex h-10 items-center rounded-xl bg-[#132B3F] px-4 text-sm font-bold text-[#FFF4DE] transition-colors hover:bg-[#FF8A5C]"
          >
            {q ? "Clear search" : "Add your first location"}
          </Link>
        </div>
      ) : (
        <div className="overflow-hidden rounded-3xl border border-[#132B3F]/8 bg-white">
          <ul className="divide-y divide-[#132B3F]/8">
            {rows.map((location) => {
              const assigned = assignedByLocation.get(location.id) ?? [];
              return (
                <li
                  key={location.id}
                  className="flex flex-wrap items-center gap-x-4 gap-y-3 p-4 sm:flex-nowrap sm:p-5"
                >
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#132B3F]/6 text-[#132B3F]/70">
                    <MapPin aria-hidden="true" className="size-5" />
                  </span>

                  <div className="min-w-0 flex-1">
                    <Link
                      href={`/admin/locations/${location.id}`}
                      className="block"
                    >
                      <p className="truncate text-[0.95rem] font-bold text-[#132B3F]">
                        {location.name}
                      </p>
                      <p className="mt-0.5 truncate text-xs text-[#132B3F]/50">
                        /services/…/{location.slug} ·{" "}
                        {serviceCountBy.get(location.id) ?? 0} service
                        {(serviceCountBy.get(location.id) ?? 0) === 1
                          ? ""
                          : "s"}{" "}
                        · {seoCountBy.get(location.id) ?? 0} custom SEO
                      </p>
                    </Link>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {assigned.map((slug) => (
                        <span
                          key={slug}
                          className="rounded-full bg-[#132B3F]/6 px-2 py-0.5 text-[0.68rem] font-bold text-[#132B3F]/60"
                        >
                          {labelFor(slug)}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <Link
                      href={`/admin/locations/${location.id}`}
                      className="inline-flex h-8 items-center justify-center rounded-lg border border-[#132B3F]/12 px-3 text-xs font-bold text-[#132B3F]/70 transition-colors hover:border-[#132B3F]/40 hover:text-[#132B3F]"
                    >
                      Edit
                    </Link>
                    <DeleteLocationForm
                      location={{ id: location.id, name: location.name }}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
