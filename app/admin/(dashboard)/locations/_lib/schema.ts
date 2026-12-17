import { z } from "zod";
import { SERVICE_SLUGS } from "@/lib/constant/services";

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const locationFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Location name needs at least 2 characters")
    .max(80, "Keep the name under 80 characters"),
  slug: z
    .string()
    .trim()
    .min(2, "Slug needs at least 2 characters")
    .max(80, "Keep the slug under 80 characters")
    .regex(SLUG_RE, "Use lowercase letters, numbers and hyphens only"),
  /** Which of the 12 services this location is published for. */
  serviceSlugs: z
    .array(z.string().refine((v) => SERVICE_SLUGS.includes(v), "Unknown service"))
    .min(1, "Pick at least one service")
    .max(SERVICE_SLUGS.length),
});

export type LocationFormValues = z.infer<typeof locationFormSchema>;

export type SaveLocationInput = LocationFormValues & {
  id?: string | null;
};

/** One SEO record per location×service pair. Empty fields = template fallback. */
export const seoEntrySchema = z.object({
  serviceSlug: z
    .string()
    .refine((v) => SERVICE_SLUGS.includes(v), "Unknown service"),
  metaTitle: z.string().trim().max(70, "Keep the meta title under 70"),
  metaDescription: z
    .string()
    .trim()
    .max(170, "Keep the meta description under 170"),
  keywords: z.string().trim().max(300, "Keep keywords under 300 characters"),
  canonicalUrl: z
    .string()
    .trim()
    .max(2048, "Canonical URL is too long")
    .refine(
      (v) =>
        v === "" ||
        v.startsWith("/") ||
        /^https?:\/\/[^\s/$.?#][^\s]*$/i.test(v),
      "Enter a full URL (https://…) or a path starting with /",
    ),
});

export const seoFormSchema = z.object({
  locationId: z.string().uuid("Invalid location"),
  entries: z.array(seoEntrySchema).max(SERVICE_SLUGS.length),
});

export type SeoFormValues = z.infer<typeof seoFormSchema>;
export type SeoEntryValues = z.infer<typeof seoEntrySchema>;

export function slugify(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}
