CREATE TYPE "blog_source" AS ENUM('manual', 'ai');--> statement-breakpoint
CREATE TYPE "blog_status" AS ENUM('draft', 'scheduled', 'published', 'archived');--> statement-breakpoint
CREATE TABLE "blog_tags" (
	"blog_id" uuid,
	"tag_id" uuid,
	CONSTRAINT "blog_tags_pkey" PRIMARY KEY("blog_id","tag_id")
);
--> statement-breakpoint
CREATE TABLE "blogs" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"slug" text NOT NULL,
	"title" text NOT NULL,
	"description" text NOT NULL,
	"body" jsonb DEFAULT '[]' NOT NULL,
	"body_html" text DEFAULT '' NOT NULL,
	"cover_media_id" uuid,
	"category_id" uuid,
	"status" "blog_status" DEFAULT 'draft'::"blog_status" NOT NULL,
	"source" "blog_source" DEFAULT 'manual'::"blog_source" NOT NULL,
	"read_time_min" integer DEFAULT 1 NOT NULL,
	"author_name" text DEFAULT 'S-Sense Media' NOT NULL,
	"meta_title" text,
	"meta_description" text,
	"published_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "categories" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"slug" text NOT NULL UNIQUE,
	"name" text NOT NULL,
	"description" text,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "media" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"url" text NOT NULL,
	"alt" text DEFAULT '' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "redirects" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"from_path" text NOT NULL UNIQUE,
	"to_path" text NOT NULL,
	"status_code" integer DEFAULT 308 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "tags" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"slug" text NOT NULL UNIQUE,
	"name" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE INDEX "blog_tags_tag_idx" ON "blog_tags" ("tag_id");--> statement-breakpoint
CREATE UNIQUE INDEX "blogs_slug_uq" ON "blogs" ("slug");--> statement-breakpoint
CREATE INDEX "blogs_public_idx" ON "blogs" ("status","published_at");--> statement-breakpoint
CREATE INDEX "blogs_category_idx" ON "blogs" ("category_id");--> statement-breakpoint
CREATE UNIQUE INDEX "redirects_from_path_uq" ON "redirects" ("from_path");--> statement-breakpoint
ALTER TABLE "blog_tags" ADD CONSTRAINT "blog_tags_blog_id_blogs_id_fkey" FOREIGN KEY ("blog_id") REFERENCES "blogs"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "blog_tags" ADD CONSTRAINT "blog_tags_tag_id_tags_id_fkey" FOREIGN KEY ("tag_id") REFERENCES "tags"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "blogs" ADD CONSTRAINT "blogs_cover_media_id_media_id_fkey" FOREIGN KEY ("cover_media_id") REFERENCES "media"("id") ON DELETE SET NULL;--> statement-breakpoint
ALTER TABLE "blogs" ADD CONSTRAINT "blogs_category_id_categories_id_fkey" FOREIGN KEY ("category_id") REFERENCES "categories"("id") ON DELETE SET NULL;