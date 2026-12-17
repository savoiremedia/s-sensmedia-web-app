"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Save } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { SERVICE_CATEGORIES, SERVICES } from "@/lib/constant/services";
import { saveLocation } from "../_lib/actions";
import {
  locationFormSchema,
  type LocationFormValues,
  slugify,
} from "../_lib/schema";

const inputCls =
  "h-11 w-full rounded-xl border border-[#132B3F]/12 bg-white px-3.5 text-sm text-[#132B3F] placeholder:text-[#132B3F]/40 focus:border-[#132B3F]/40 focus:ring-2 focus:ring-[#132B3F]/15 outline-none";

export type InitialLocation = {
  id: string;
  name: string;
  slug: string;
  serviceSlugs: string[];
};

/** Create/edit form: name, URL slug and the services this location publishes for. */
export default function LocationForm({ initial }: { initial?: InitialLocation }) {
  const router = useRouter();
  const editing = Boolean(initial);

  const form = useForm<LocationFormValues>({
    resolver: zodResolver(locationFormSchema),
    defaultValues: {
      name: initial?.name ?? "",
      slug: initial?.slug ?? "",
      serviceSlugs: initial?.serviceSlugs ?? [],
    },
  });

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = form;

  const name = watch("name");
  const serviceSlugs = watch("serviceSlugs");
  const [serverError, setServerError] = useState<string | null>(null);

  // Auto-slug from the name until the editor touches the slug field.
  const [slugTouched, setSlugTouched] = useState(editing);
  useEffect(() => {
    if (slugTouched) return;
    setValue("slug", slugify(name), { shouldValidate: true });
  }, [name, slugTouched, setValue]);

  const toggleService = (slug: string, checked: boolean) => {
    const next = checked
      ? [...serviceSlugs, slug]
      : serviceSlugs.filter((value) => value !== slug);
    setValue("serviceSlugs", next, { shouldValidate: true });
  };

  const onSubmit = handleSubmit(async (values) => {
    setServerError(null);
    const result = await saveLocation({ ...values, id: initial?.id ?? null });

    if (!result.ok) {
      setServerError(result.error);
      toast.error("Could not save the location", {
        description: result.error,
      });
      return;
    }

    if (editing) {
      toast.success("Location saved", {
        description: "Public pages and the sitemap revalidate automatically.",
      });
      router.refresh();
    } else {
      toast.success("Location created", {
        description: "Now set its per-service SEO on the next screen.",
      });
      router.push(`/admin/locations/${result.id}`);
    }
  });

  return (
    <form onSubmit={onSubmit} className="grid gap-6" noValidate>
      {serverError && (
        <p className="rounded-xl border border-[#FF8A5C]/40 bg-[#FF8A5C]/10 px-4 py-3 text-sm font-semibold text-[#A8431B]">
          {serverError}
        </p>
      )}

      <div className="grid gap-4 items-start sm:grid-cols-2">
        <label className="grid gap-1.5">
          <span className="text-sm font-bold text-[#132B3F]">Location name</span>
          <input
            {...register("name")}
            placeholder="e.g. Thane"
            className={inputCls}
            aria-invalid={Boolean(errors.name)}
          />
          {errors.name && (
            <span className="text-xs font-semibold text-[#A8431B]">
              {errors.name.message}
            </span>
          )}
        </label>

        <label className="grid gap-1.5">
          <span className="text-sm font-bold text-[#132B3F]">URL slug</span>
          <input
            {...register("slug")}
            placeholder="thane"
            className={inputCls}
            aria-invalid={Boolean(errors.slug)}
            onChange={(event) => {
              setSlugTouched(true);
              register("slug").onChange(event);
            }}
          />
          <span className="text-xs text-[#132B3F]/50">
            Page URL: /services/&lt;category&gt;/&lt;service&gt;/
            {watch("slug") || "slug"}
          </span>
          {errors.slug && (
            <span className="text-xs font-semibold text-[#A8431B]">
              {errors.slug.message}
            </span>
          )}
        </label>
      </div>

      <fieldset className="grid gap-3">
        <legend className="text-sm font-bold text-[#132B3F]">
          Publish this location for
        </legend>
        <p className="text-xs text-[#132B3F]/55">
          Each selected service gets its own page at
          /services/…/&lt;service&gt;/{watch("slug") || "slug"} — SEO is edited
          per service after saving.
        </p>

        {SERVICE_CATEGORIES.map((category) => {
          const group = SERVICES.filter((s) => s.category === category.slug);
          return (
            <div
              key={category.slug}
              className="rounded-xl border border-[#132B3F]/10 bg-white p-3"
            >
              <p className="mb-2 text-xs font-black tracking-[0.14em] text-[#132B3F]/45 uppercase">
                {category.label}
              </p>
              <div className="grid gap-2 sm:grid-cols-2">
                {group.map((service) => {
                  const checked = serviceSlugs.includes(service.slug);
                  return (
                    <label
                      key={service.slug}
                      className={`flex cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm transition-colors ${
                        checked
                          ? "bg-[#132B3F]/6 font-semibold text-[#132B3F]"
                          : "text-[#132B3F]/70 hover:bg-[#132B3F]/4"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={(event) =>
                          toggleService(service.slug, event.target.checked)
                        }
                        className="size-4 accent-[#132B3F]"
                      />
                      {service.label}
                    </label>
                  );
                })}
              </div>
            </div>
          );
        })}
        {errors.serviceSlugs && (
          <span className="text-xs font-semibold text-[#A8431B]">
            {errors.serviceSlugs.message}
          </span>
        )}
      </fieldset>

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex cursor-pointer h-11 items-center justify-center gap-2 rounded-xl bg-[#132B3F] px-5 text-sm font-bold text-[#FFF4DE] transition-colors hover:bg-[#132B3F]/90 disabled:opacity-50"
        >
          {isSubmitting ? (
            <Loader2 aria-hidden="true" className="size-4 animate-spin" />
          ) : (
            <Save aria-hidden="true" className="size-4" />
          )}
          {editing ? "Save location" : "Create location"}
        </button>
      </div>
    </form>
  );
}
