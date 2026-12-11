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
import type { ServicePageContent } from "@/lib/services/types";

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

/** Lifecycle of a location-specific service page. */
export const servicePageStatus = pgEnum("service_page_status", [
  "draft",
  "published",
]);

export const locations = pgTable("locations", {
  id: uuid("id").primaryKey().defaultRandom(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  createdAt,
});

export const servicePages = pgTable(
  "service_pages",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    locationId: uuid("location_id")
      .notNull()
      .references(() => locations.id, { onDelete: "cascade" }),
    /** Registry key, e.g. `web-services/search-engine-optimization`. */
    serviceKey: text("service_key").notNull(),
    status: servicePageStatus("status").notNull().default("draft"),
    /** Full ServicePageContent snapshot: seo / hero / cta / faqs / sections. */
    content: jsonb("content")
      .$type<ServicePageContent>()
      .notNull()
      .default(sql`'{}'`),
    publishedAt: timestamp("published_at", { withTimezone: true }),
    createdAt,
    updatedAt,
  },
  (t) => ({
    locSvcIdx: uniqueIndex("service_pages_loc_svc_uq").on(
      t.locationId,
      t.serviceKey,
    ),
    keyIdx: index("service_pages_key_idx").on(t.serviceKey),
    publicIdx: index("service_pages_public_idx").on(t.status),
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
