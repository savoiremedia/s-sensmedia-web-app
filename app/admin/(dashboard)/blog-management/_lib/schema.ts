import { z } from "zod";

export const statusEnum = z.enum([
  "draft",
  "scheduled",
  "published",
  "archived",
]);
export type PostStatus = z.infer<typeof statusEnum>;

/**
 * Plain field schema — usable for `.safeParse` and inference. (A schema with a
 * refinement cannot be `.pick`ed, which the save action needs.)
 */
export const formSchemaBase = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Title needs at least 3 characters")
    .max(160, "Keep the title under 160 characters"),
  slug: z
    .string()
    .trim()
    .min(3, "Slug needs at least 3 characters")
    .max(200, "Keep the slug under 200 characters")
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "Use lowercase letters, numbers and hyphens only",
    ),
  description: z
    .string()
    .trim()
    .min(10, "Write at least 10 characters")
    .max(320, "Keep it under 320 characters"),
  status: statusEnum,
  /** datetime-local value in the browser, ISO string on the server. */
  publishedAt: z.string(),
  categoryName: z.string().trim().max(60, "Category name is too long"),
  tags: z
    .array(z.string().trim().min(1).max(40, "Tags are max 40 characters"))
    .max(10, "Up to 10 tags"),
  /**
   * Cover image URL — hosted anywhere (Unsplash, your CDN, a Supabase public
   * URL…). We never upload files ourselves, so there is no storage bucket in
   * the loop and no image-host allow-list to fight with.
   */
  coverUrl: z
    .string()
    .trim()
    .max(2048, "Image URL is too long")
    .refine(
      (value) => value === "" || z.url().safeParse(value).success,
      "Enter a valid image URL",
    )
    .optional(),
  /** Alt text for the cover image (accessibility + SEO). */
  coverAlt: z.string().trim().max(160, "Alt text is too long"),
  metaTitle: z.string().trim().max(70, "Keep the meta title under 70"),
  metaDescription: z
    .string()
    .trim()
    .max(170, "Keep the meta description under 170"),
});

export const formSchema = formSchemaBase.superRefine((data, ctx) => {
  if (data.status !== "scheduled") return;
  if (!data.publishedAt) {
    ctx.addIssue({
      code: "custom",
      path: ["publishedAt"],
      message: "Pick a date and time to publish",
    });
    return;
  }
  const time = new Date(data.publishedAt).getTime();
  if (Number.isNaN(time)) {
    ctx.addIssue({
      code: "custom",
      path: ["publishedAt"],
      message: "That date isn't valid",
    });
    return;
  }
  if (time <= Date.now()) {
    ctx.addIssue({
      code: "custom",
      path: ["publishedAt"],
      message: "Choose a time in the future",
    });
  }
});

export type PostFormValues = z.infer<typeof formSchemaBase>;

export type SavePostInput = PostFormValues & {
  id?: string | null;
  body: unknown[];
  bodyHtml: string;
};

export function slugify(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 200);
}

/** ISO → value for `<input type="datetime-local">` in the viewer's timezone. */
export function toLocalInput(iso: string | null): string {
  if (!iso) return "";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

export function htmlHasText(html: string): boolean {
  return (
    html
      .replace(/<[^>]*>/g, " ")
      .replace(/&nbsp;/g, " ")
      .trim().length > 0
  );
}

/** ~200 words per minute, never less than a 1 minute read. */
export function estimateReadTime(html: string): number {
  const words = html
    .replace(/<[^>]*>/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}
