import { sql } from "drizzle-orm";
import {
  index,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  primaryKey,
  text,
  timestamp,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";

/** Lifecycle of a blog post. `scheduled` posts go live on their own once `published_at` passes. */
export const blogStatus = pgEnum("blog_status", [
  "draft",
  "scheduled",
  "published",
  "archived",
]);

/** Where the content came from. `ai` is reserved for future automation. */
export const blogSource = pgEnum("blog_source", ["manual", "ai"]);

const createdAt = timestamp("created_at", { withTimezone: true })
  .notNull()
  .defaultNow();

const updatedAt = timestamp("updated_at", { withTimezone: true })
  .notNull()
  .defaultNow()
  .$onUpdate(() => new Date());

export const media = pgTable("media", {
  id: uuid("id").primaryKey().defaultRandom(),
  url: text("url").notNull(),
  alt: text("alt").notNull().default(""),
  createdAt,
});

export const categories = pgTable("categories", {
  id: uuid("id").primaryKey().defaultRandom(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  description: text("description"),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt,
});

export const tags = pgTable("tags", {
  id: uuid("id").primaryKey().defaultRandom(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  createdAt,
});

export const blogs = pgTable(
  "blogs",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    slug: text("slug").notNull(),
    title: text("title").notNull(),
    description: text("description").notNull(),
    /** BlockNote document (JSON blocks) — the source of truth. */
    body: jsonb("body").$type<unknown[]>().notNull().default(sql`'[]'`),
    /** Sanitized HTML rendered from `body` for fast public reads. */
    bodyHtml: text("body_html").notNull().default(""),
    coverMediaId: uuid("cover_media_id").references(() => media.id, {
      onDelete: "set null",
    }),
    categoryId: uuid("category_id").references(() => categories.id, {
      onDelete: "set null",
    }),
    status: blogStatus("status").notNull().default("draft"),
    source: blogSource("source").notNull().default("manual"),
    readTimeMin: integer("read_time_min").notNull().default(1),
    authorName: text("author_name").notNull().default("S-Sense Media"),
    metaTitle: text("meta_title"),
    metaDescription: text("meta_description"),
    publishedAt: timestamp("published_at", { withTimezone: true }),
    createdAt,
    updatedAt,
  },
  (t) => ({
    slugIdx: uniqueIndex("blogs_slug_uq").on(t.slug),
    publicIdx: index("blogs_public_idx").on(t.status, t.publishedAt),
    categoryIdx: index("blogs_category_idx").on(t.categoryId),
  }),
);

export const blogTags = pgTable(
  "blog_tags",
  {
    blogId: uuid("blog_id")
      .notNull()
      .references(() => blogs.id, { onDelete: "cascade" }),
    tagId: uuid("tag_id")
      .notNull()
      .references(() => tags.id, { onDelete: "cascade" }),
  },
  (t) => ({
    pk: primaryKey({ columns: [t.blogId, t.tagId] }),
    tagIdx: index("blog_tags_tag_idx").on(t.tagId),
  }),
);

/**
 * A city/area the agency serves. Published per service through
 * `locationServices`; each location×service pair gets its own SEO row in
 * `locationSeo` so every location page can target its own keywords.
 */
export const locations = pgTable(
  "locations",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    name: text("name").notNull(),
    slug: text("slug").notNull(),
    createdAt,
    updatedAt,
  },
  (t) => ({
    slugIdx: uniqueIndex("locations_slug_uq").on(t.slug),
  }),
);

/** Which of the 12 services a location is published for (many-to-many). */
export const locationServices = pgTable(
  "location_services",
  {
    locationId: uuid("location_id")
      .notNull()
      .references(() => locations.id, { onDelete: "cascade" }),
    serviceSlug: text("service_slug").notNull(),
  },
  (t) => ({
    pk: primaryKey({ columns: [t.locationId, t.serviceSlug] }),
    serviceIdx: index("location_services_service_idx").on(t.serviceSlug),
  }),
);

/** Per location×service SEO overrides — blank fields fall back to templates. */
export const locationSeo = pgTable(
  "location_seo",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    locationId: uuid("location_id")
      .notNull()
      .references(() => locations.id, { onDelete: "cascade" }),
    serviceSlug: text("service_slug").notNull(),
    metaTitle: text("meta_title"),
    metaDescription: text("meta_description"),
    keywords: text("keywords"),
    /** Absolute or site-relative canonical override; empty = self-canonical. */
    canonicalUrl: text("canonical_url"),
    createdAt,
    updatedAt,
  },
  (t) => ({
    pairIdx: uniqueIndex("location_seo_pair_uq").on(
      t.locationId,
      t.serviceSlug,
    ),
  }),
);

export const redirects = pgTable(
  "redirects",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    fromPath: text("from_path").notNull().unique(),
    toPath: text("to_path").notNull(),
    statusCode: integer("status_code").notNull().default(308),
    createdAt,
  },
  (t) => ({
    fromPathIdx: uniqueIndex("redirects_from_path_uq").on(t.fromPath),
  }),
);
