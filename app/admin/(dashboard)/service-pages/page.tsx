import Link from "next/link";
import { db } from "@/lib/db";
import { locations, servicePages } from "@/lib/db/schema";
import { listServiceDefinitions } from "@/lib/services/registry";
import {
  addLocation,
  createServicePage,
  deleteServicePage,
  setServicePageStatus,
} from "./_lib/actions";

const BADGE: Record<string, string> = {
  draft: "bg-[#FF8A5C]/25 text-[#A8431B]",
  published: "bg-[#132B3F]/10 text-[#132B3F]",
};

export default async function ServicePagesPage() {
  const defs = listServiceDefinitions();
  const locs = await db.select().from(locations);
  const rows = await db
    .select({
      id: servicePages.id,
      serviceKey: servicePages.serviceKey,
      status: servicePages.status,
      locationId: servicePages.locationId,
    })
    .from(servicePages);

  const rowByKey = new Map<string, (typeof rows)[number]>();
  for (const row of rows)
    rowByKey.set(`${row.serviceKey}|${row.locationId}`, row);

  return (
    <div className="grid gap-8">
      <div>
        <p className="text-xs font-bold tracking-[0.2em] text-[#FF8A5C] uppercase">
          Content
        </p>
        <h1 className="mt-2 text-[clamp(1.9rem,4vw,2.75rem)] leading-none font-black tracking-tight text-[#132B3F]">
          Service pages
        </h1>
        <p className="mt-2 text-sm text-[#132B3F]/55">
          {rows.length} service page rows
        </p>
      </div>

      <form
        action={addLocation}
        className="grid gap-3 rounded-3xl border border-[#132B3F]/8 bg-white p-6"
      >
        <p className="font-bold text-[#132B3F]">Add location</p>
        <div className="flex flex-wrap gap-3">
          <input
            name="name"
            placeholder="e.g. Thane"
            className="h-10 rounded-xl border border-[#132B3F]/15 bg-white px-4 text-sm outline-none focus-visible:ring-2 focus-visible:ring-[#132B3F]/40"
          />
          <input
            name="slug"
            placeholder="e.g. thane"
            className="h-10 rounded-xl border border-[#132B3F]/15 bg-white px-4 text-sm outline-none focus-visible:ring-2 focus-visible:ring-[#132B3F]/40"
          />
          <button
            type="submit"
            className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#132B3F] px-5 text-sm font-bold text-[#FFF4DE] transition-colors hover:bg-[#FF8A5C]"
          >
            Add location
          </button>
        </div>
      </form>

      {locs.length === 0 ? (
        <p className="text-sm text-[#132B3F]/60">No locations yet.</p>
      ) : (
        locs.map((loc) => {
          const missing = defs.filter(
            (def) => !rowByKey.has(`${def.key}|${loc.id}`),
          );
          const existing = defs.filter((def) =>
            rowByKey.has(`${def.key}|${loc.id}`),
          );
          return (
            <div
              key={loc.id}
              className="grid gap-3 rounded-3xl border border-[#132B3F]/8 bg-white p-6"
            >
              <p className="font-bold text-[#132B3F]">
                {loc.name} ({loc.slug})
              </p>
              {missing.length > 0 ? (
                <div className="grid gap-2">
                  {missing.map((def) => (
                    <form
                      key={def.key}
                      action={createServicePage}
                      className="flex items-center gap-2"
                    >
                      <input type="hidden" name="serviceKey" value={def.key} />
                      <input type="hidden" name="locationId" value={loc.id} />
                      <span className="text-sm text-[#132B3F]/70">
                        {def.label}
                      </span>
                      <button
                        type="submit"
                        className="inline-flex h-8 items-center rounded-lg bg-[#132B3F] px-3 text-xs font-bold text-[#FFF4DE]"
                      >
                        Create draft
                      </button>
                    </form>
                  ))}
                </div>
              ) : null}
              {existing.map((def) => {
                const row = rowByKey.get(`${def.key}|${loc.id}`);
                if (!row) return null;
                return (
                  <div
                    key={`${def.key}|${loc.id}`}
                    className="flex flex-wrap items-center gap-3 rounded-2xl border border-[#132B3F]/10 bg-white px-4 py-3"
                  >
                    <span className="text-sm font-semibold text-[#132B3F]">
                      {def.label}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[0.65rem] font-extrabold uppercase tracking-wider ${BADGE[row.status] ?? ""}`}
                    >
                      {row.status}
                    </span>
                    <span className="text-sm text-[#132B3F]/55">
                      {loc.slug}
                    </span>
                    <span className="flex-1" />
                    <Link
                      href={`${def.baseHref}/${loc.slug}`}
                      className="inline-flex h-8 items-center rounded-lg border border-[#132B3F]/15 bg-white px-3 text-xs font-bold text-[#132B3F] transition-colors hover:bg-[#132B3F]/5"
                    >
                      View live
                    </Link>
                    <Link
                      href={`/admin/service-pages/edit?service=${encodeURIComponent(def.key)}&location=${loc.slug}`}
                      className="inline-flex h-8 items-center rounded-lg border border-[#132B3F]/15 bg-white px-3 text-xs font-bold text-[#132B3F] transition-colors hover:bg-[#132B3F]/5"
                    >
                      Edit
                    </Link>
                    <form action={setServicePageStatus}>
                      <input type="hidden" name="id" value={row.id} />
                      {row.status === "draft" ? (
                        <button
                          type="submit"
                          name="status"
                          value="published"
                          className="inline-flex h-8 items-center rounded-lg bg-[#132B3F] px-3 text-xs font-bold text-[#FFF4DE]"
                        >
                          Publish
                        </button>
                      ) : (
                        <button
                          type="submit"
                          name="status"
                          value="draft"
                          className="inline-flex h-8 items-center rounded-lg border border-[#FF8A5C]/40 bg-white px-3 text-xs font-bold text-[#A8431B]"
                        >
                          Unpublish
                        </button>
                      )}
                    </form>
                    <form action={deleteServicePage}>
                      <input type="hidden" name="id" value={row.id} />
                      <button
                        type="submit"
                        className="inline-flex h-8 items-center rounded-lg border border-[#132B3F]/15 bg-white px-3 text-xs font-bold text-[#132B3F]"
                      >
                        Delete
                      </button>
                    </form>
                  </div>
                );
              })}
            </div>
          );
        })
      )}
    </div>
  );
}
