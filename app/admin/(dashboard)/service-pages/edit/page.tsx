import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { db } from "@/lib/db";
import { locations, servicePages } from "@/lib/db/schema";
import { mergeServiceContent } from "@/lib/services/load";
import { getServiceDefinition } from "@/lib/services/registry";
import { SECTION_DEFAULTS } from "@/lib/services/section-defaults";
import {
  SECTION_OTHER_FIELDS,
  SECTION_STRING_FIELDS,
} from "@/lib/services/section-fields";
import type {
  ServiceDefinition,
  ServicePageContent,
} from "@/lib/services/types";
import { saveServicePage } from "../_lib/edit-actions";

type SearchParams = Promise<{
  [key: string]: string | string[] | undefined;
}>;

function humanizeField(field: string): string {
  return field
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/[_-]+/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase())
    .trim();
}

export default function ServicePageEdit({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-3xl p-6 text-sm text-[#132B3F]/60">
          Loading…
        </div>
      }
    >
      <ServicePageEditContent searchParams={searchParams} />
    </Suspense>
  );
}

async function ServicePageEditContent({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const serviceKey =
    typeof params.service === "string" ? params.service : undefined;
  const locationSlug =
    typeof params.location === "string" ? params.location : undefined;
  if (!serviceKey || !locationSlug) notFound();

  let def: ServiceDefinition;
  try {
    def = getServiceDefinition(serviceKey);
  } catch {
    notFound();
  }

  const locRows = await db
    .select()
    .from(locations)
    .where(eq(locations.slug, locationSlug))
    .limit(1);
  if (locRows.length === 0) notFound();
  const loc = locRows[0];

  const rows = await db
    .select()
    .from(servicePages)
    .where(eq(servicePages.serviceKey, serviceKey))
    .limit(1);
  const stored =
    rows.length > 0 && rows[0].locationId === loc.id
      ? (rows[0].content as ServicePageContent | null)
      : null;
  const base = mergeServiceContent(def.defaults(), stored);

  // Section keys: known defaults plus any stored custom keys.
  const defaultSections = SECTION_DEFAULTS[def.key] ?? {};
  const sectionKeys = Array.from(
    new Set([
      ...Object.keys(defaultSections),
      ...Object.keys(base.sections ?? {}),
    ]),
  );

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <p className="text-xs font-bold tracking-[0.2em] text-[#FF8A5C] uppercase">
          Content
        </p>
        <h1 className="mt-2 text-[clamp(1.9rem,4vw,2.75rem)] leading-none font-black tracking-tight text-[#132B3F]">
          Edit service page
        </h1>
        <p className="mt-2 text-sm text-[#132B3F]/55">
          {def.label} · {loc.name}
        </p>
      </div>
      <form
        action={saveServicePage}
        className="grid gap-4 rounded-3xl border border-[#132B3F]/8 bg-white p-6"
      >
        <input type="hidden" name="service" value={serviceKey} />
        <input type="hidden" name="location" value={locationSlug} />
        <div className="grid gap-1">
          <label
            htmlFor="seo-title"
            className="text-sm font-semibold text-[#132B3F]"
          >
            SEO title
          </label>
          <input
            id="seo-title"
            name="seo.title"
            defaultValue={base.seo.title}
            className="h-10 rounded-xl border border-[#132B3F]/15 bg-white px-4 text-sm outline-none focus-visible:ring-2 focus-visible:ring-[#132B3F]/40"
          />
        </div>
        <div className="grid gap-1">
          <label
            htmlFor="seo-description"
            className="text-sm font-semibold text-[#132B3F]"
          >
            SEO description
          </label>
          <textarea
            id="seo-description"
            name="seo.description"
            defaultValue={base.seo.description}
            rows={3}
            className="rounded-xl border border-[#132B3F]/15 bg-white px-4 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-[#132B3F]/40"
          />
        </div>
        <div className="grid gap-1">
          <label
            htmlFor="seo-keywords"
            className="text-sm font-semibold text-[#132B3F]"
          >
            SEO keywords (one per line)
          </label>
          <textarea
            id="seo-keywords"
            name="seo.keywords"
            defaultValue={(base.seo.keywords ?? []).join("\n")}
            rows={2}
            className="rounded-xl border border-[#132B3F]/15 bg-white px-4 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-[#132B3F]/40"
          />
        </div>
        <div className="grid gap-1">
          <label
            htmlFor="hero-title"
            className="text-sm font-semibold text-[#132B3F]"
          >
            Hero title
          </label>
          <input
            id="hero-title"
            name="hero.title"
            defaultValue={base.hero.title}
            className="h-10 rounded-xl border border-[#132B3F]/15 bg-white px-4 text-sm outline-none focus-visible:ring-2 focus-visible:ring-[#132B3F]/40"
          />
        </div>
        <div className="grid gap-1">
          <label
            htmlFor="hero-description"
            className="text-sm font-semibold text-[#132B3F]"
          >
            Hero description
          </label>
          <textarea
            id="hero-description"
            name="hero.description"
            defaultValue={base.hero.description}
            rows={2}
            className="rounded-xl border border-[#132B3F]/15 bg-white px-4 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-[#132B3F]/40"
          />
        </div>
        <div className="grid gap-1">
          <label
            htmlFor="cta-heading"
            className="text-sm font-semibold text-[#132B3F]"
          >
            CTA heading
          </label>
          <input
            id="cta-heading"
            name="cta.heading"
            defaultValue={base.cta.heading}
            className="h-10 rounded-xl border border-[#132B3F]/15 bg-white px-4 text-sm outline-none focus-visible:ring-2 focus-visible:ring-[#132B3F]/40"
          />
        </div>
        <div className="grid gap-1">
          <label
            htmlFor="cta-description"
            className="text-sm font-semibold text-[#132B3F]"
          >
            CTA description
          </label>
          <textarea
            id="cta-description"
            name="cta.description"
            defaultValue={base.cta.description}
            rows={2}
            className="rounded-xl border border-[#132B3F]/15 bg-white px-4 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-[#132B3F]/40"
          />
        </div>
        {base.cta.secondary ? (
          <>
            <div className="grid gap-1">
              <label
                htmlFor="cta-secondary-label"
                className="text-sm font-semibold text-[#132B3F]"
              >
                CTA secondary label
              </label>
              <input
                id="cta-secondary-label"
                name="cta.secondary.label"
                defaultValue={base.cta.secondary.label}
                className="h-10 rounded-xl border border-[#132B3F]/15 bg-white px-4 text-sm outline-none focus-visible:ring-2 focus-visible:ring-[#132B3F]/40"
              />
            </div>
            <div className="grid gap-1">
              <label
                htmlFor="cta-secondary-href"
                className="text-sm font-semibold text-[#132B3F]"
              >
                CTA secondary href
              </label>
              <input
                id="cta-secondary-href"
                name="cta.secondary.href"
                defaultValue={base.cta.secondary.href}
                className="h-10 rounded-xl border border-[#132B3F]/15 bg-white px-4 text-sm outline-none focus-visible:ring-2 focus-visible:ring-[#132B3F]/40"
              />
            </div>
          </>
        ) : null}
        <div className="grid gap-1">
          <label
            htmlFor="faqs"
            className="text-sm font-semibold text-[#132B3F]"
          >
            FAQs (JSON array of {"{question, answer}"})
          </label>
          <textarea
            id="faqs"
            name="faqs"
            defaultValue={JSON.stringify(base.faqs)}
            rows={4}
            className="rounded-xl border border-[#132B3F]/15 bg-white px-4 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-[#132B3F]/40"
          />
        </div>
        {sectionKeys.map((key) => {
          const stringFields = SECTION_STRING_FIELDS[def.key]?.[key];
          if (stringFields) {
            const currentSection: Record<string, unknown> = (base.sections[
              key
            ] ??
              defaultSections[key] ??
              {}) as Record<string, unknown>;
            const otherFields = SECTION_OTHER_FIELDS[def.key]?.[key] ?? [];
            return (
              <div key={key} className="grid gap-1">
                <label
                  htmlFor={`section-${key}-${stringFields[0]}`}
                  className="text-sm font-semibold text-[#132B3F]"
                >
                  Section: {key}
                </label>
                {stringFields.map((field) => {
                  const currentValue = String(currentSection[field] ?? "");
                  return (
                    <div key={field} className="grid gap-1">
                      <label
                        htmlFor={`section-${key}-${field}`}
                        className="text-sm text-[#132B3F]/70"
                      >
                        {humanizeField(field)}
                      </label>
                      <input
                        id={`section-${key}-${field}`}
                        name={`sections.${key}.${field}`}
                        defaultValue={currentValue}
                        className="h-10 rounded-xl border border-[#132B3F]/15 bg-white px-4 text-sm outline-none focus-visible:ring-2 focus-visible:ring-[#132B3F]/40"
                      />
                    </div>
                  );
                })}
                {otherFields.length > 0 && (
                  <div key="complex" className="grid gap-1">
                    <label
                      htmlFor={`section-${key}-json`}
                      className="text-sm text-[#132B3F]/70"
                    >
                      Section: {key} (complex fields, JSON)
                    </label>
                    <textarea
                      id={`section-${key}-json`}
                      name={`sections.${key}`}
                      defaultValue={JSON.stringify(
                        Object.fromEntries(
                          otherFields.map((field) => [
                            field,
                            currentSection[field] ?? null,
                          ]),
                        ),
                      )}
                      rows={4}
                      className="rounded-xl border border-[#132B3F]/15 bg-white px-4 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-[#132B3F]/40"
                    />
                  </div>
                )}
              </div>
            );
          }
          return (
            <div key={key} className="grid gap-1">
              <label
                htmlFor={`section-${key}`}
                className="text-sm font-semibold text-[#132B3F]"
              >
                Section: {key}
              </label>
              <textarea
                id={`section-${key}`}
                name={`sections.${key}`}
                defaultValue={JSON.stringify(
                  base.sections[key] ?? defaultSections[key],
                )}
                rows={4}
                className="rounded-xl border border-[#132B3F]/15 bg-white px-4 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-[#132B3F]/40"
              />
            </div>
          );
        })}
        <div className="flex gap-3">
          <button
            type="submit"
            className="inline-flex h-10 items-center rounded-xl bg-[#132B3F] px-5 text-sm font-bold text-[#FFF4DE] transition-colors hover:bg-[#FF8A5C]"
          >
            Save
          </button>
          <a
            href="/admin/service-pages"
            className="inline-flex h-10 items-center rounded-xl border border-[#132B3F]/15 bg-white px-5 text-sm font-bold text-[#132B3F]"
          >
            Cancel
          </a>
        </div>
      </form>
    </div>
  );
}
