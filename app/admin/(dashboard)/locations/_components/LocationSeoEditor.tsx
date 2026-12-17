"use client";

import { Loader2, Search, Save } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { getService } from "@/lib/constant/services";
import {
  defaultKeywords,
  defaultMetaDescription,
  defaultMetaTitle,
} from "@/lib/locations/seo-defaults";
import { saveLocationSeo } from "../_lib/actions";
import type { SeoEntryValues } from "../_lib/schema";

const inputCls =
  "h-11 w-full rounded-xl border border-[#132B3F]/12 bg-white px-3.5 text-sm text-[#132B3F] placeholder:text-[#132B3F]/40 focus:border-[#132B3F]/40 focus:ring-2 focus:ring-[#132B3F]/15 outline-none";
const areaCls = `${inputCls} h-auto py-2.5 leading-relaxed`;

export type SeoInitial = SeoEntryValues;

/**
 * Per location×service SEO editor. Blank fields fall back to the auto
 * templates shown as placeholders, so the admin only overrides what matters.
 */
export default function LocationSeoEditor({
  locationId,
  locationName,
  locationSlug,
  services,
  initial,
}: {
  locationId: string;
  locationName: string;
  locationSlug: string;
  /** The location's currently saved service slugs. */
  services: string[];
  initial: SeoInitial[];
}) {
  const router = useRouter();
  const [entries, setEntries] = useState<SeoInitial[]>(
    services.map(
      (slug) =>
        initial.find((entry) => entry.serviceSlug === slug) ?? {
          serviceSlug: slug,
          metaTitle: "",
          metaDescription: "",
          keywords: "",
          canonicalUrl: "",
        },
    ),
  );
  const [saving, setSaving] = useState(false);

  const update = (slug: string, patch: Partial<SeoInitial>) => {
    setEntries((prev) =>
      prev.map((entry) =>
        entry.serviceSlug === slug ? { ...entry, ...patch } : entry,
      ),
    );
  };

  const onSave = async () => {
    setSaving(true);
    try {
      const result = await saveLocationSeo({ locationId, entries });
      if (!result.ok) {
        toast.error("Could not save SEO", { description: result.error });
        return;
      }
      toast.success("SEO saved", {
        description: "Location pages and the sitemap revalidate automatically.",
      });
      router.refresh();
    } catch {
      toast.error("Could not save SEO", {
        description: "Something went wrong. Please try again.",
      });
    } finally {
      setSaving(false);
    }
  };

  if (services.length === 0) return null;

  return (
    <section className="grid gap-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-bold tracking-[0.2em] text-[#FF8A5C] uppercase">
            SEO
          </p>
          <h2 className="mt-2 text-[clamp(1.3rem,3vw,1.9rem)] leading-none font-black tracking-tight text-[#132B3F]">
            Page SEO by service
          </h2>
          <p className="mt-2 text-sm text-[#132B3F]/55">
            One row per service published for {locationName}. Leave a field
            blank to use the auto-generated default.
          </p>
        </div>
        <button
          type="button"
          onClick={onSave}
          disabled={saving}
          className="inline-flex cursor-pointer h-10 items-center justify-center gap-2 rounded-xl bg-[#132B3F] px-4 text-sm font-bold text-[#FFF4DE] transition-colors hover:bg-[#132B3F]/90 disabled:opacity-50"
        >
          {saving ? (
            <Loader2 aria-hidden="true" className="size-4 animate-spin" />
          ) : (
            <Save aria-hidden="true" className="size-4" />
          )}
          Save SEO
        </button>
      </div>

      <div className="grid gap-4">
        {entries.map((entry) => {
          const service = getService(entry.serviceSlug);
          if (!service) return null;
          const title = entry.metaTitle || defaultMetaTitle(service, locationName);
          const desc =
            entry.metaDescription ||
            defaultMetaDescription(service, locationName);

          return (
            <div
              key={entry.serviceSlug}
              className="grid gap-4 rounded-2xl border border-[#132B3F]/10 bg-white p-4 sm:p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-black text-[#132B3F]">
                  {service.label}
                </p>
                <a
                  href={`${service.path}/${locationSlug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#132B3F]/55 hover:text-[#132B3F]"
                >
                  <Search aria-hidden="true" className="size-3.5" />
                  Preview URL
                </a>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-1.5">
                  <span className="text-sm font-bold text-[#132B3F]">
                    Meta title{" "}
                    <span className="font-medium text-[#132B3F]/45">
                      ({title.length}/70)
                    </span>
                  </span>
                  <input
                    value={entry.metaTitle}
                    onChange={(event) =>
                      update(entry.serviceSlug, {
                        metaTitle: event.target.value,
                      })
                    }
                    placeholder={defaultMetaTitle(service, locationName)}
                    maxLength={70}
                    className={inputCls}
                  />
                </label>

                <label className="grid gap-1.5">
                  <span className="text-sm font-bold text-[#132B3F]">
                    Canonical URL{" "}
                    <span className="font-medium text-[#132B3F]/45">
                      (blank = this page)
                    </span>
                  </span>
                  <input
                    value={entry.canonicalUrl}
                    onChange={(event) =>
                      update(entry.serviceSlug, {
                        canonicalUrl: event.target.value,
                      })
                    }
                    placeholder="https://www.s-sensemedia.com/…"
                    className={inputCls}
                  />
                </label>
              </div>

              <label className="grid gap-1.5">
                <span className="text-sm font-bold text-[#132B3F]">
                  Meta description{" "}
                  <span className="font-medium text-[#132B3F]/45">
                    ({desc.length}/170)
                  </span>
                </span>
                <textarea
                  value={entry.metaDescription}
                  onChange={(event) =>
                    update(entry.serviceSlug, {
                      metaDescription: event.target.value,
                    })
                  }
                  placeholder={defaultMetaDescription(service, locationName)}
                  maxLength={170}
                  rows={2}
                  className={areaCls}
                />
              </label>

              <label className="grid gap-1.5">
                <span className="text-sm font-bold text-[#132B3F]">
                  Keywords{" "}
                  <span className="font-medium text-[#132B3F]/45">
                    (comma separated)
                  </span>
                </span>
                <input
                  value={entry.keywords}
                  onChange={(event) =>
                    update(entry.serviceSlug, { keywords: event.target.value })
                  }
                  placeholder={defaultKeywords(service, locationName).join(", ")}
                  className={inputCls}
                />
              </label>
            </div>
          );
        })}
      </div>
    </section>
  );
}
