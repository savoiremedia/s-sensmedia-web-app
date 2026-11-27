-- Row Level Security: every table is readable by the public where appropriate,
-- and writable only by the service role (no write policies exist for anon/authenticated).

ALTER TABLE "public"."blogs" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "public"."categories" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "public"."tags" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "public"."blog_tags" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "public"."media" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "public"."redirects" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE POLICY "Public read live blogs" ON "public"."blogs" FOR SELECT TO anon, authenticated USING ("status" IN ('published', 'scheduled') AND "published_at" <= now());--> statement-breakpoint
CREATE POLICY "Public read categories" ON "public"."categories" FOR SELECT TO anon, authenticated USING (true);--> statement-breakpoint
CREATE POLICY "Public read tags" ON "public"."tags" FOR SELECT TO anon, authenticated USING (true);--> statement-breakpoint
CREATE POLICY "Public read blog tags" ON "public"."blog_tags" FOR SELECT TO anon, authenticated USING (true);--> statement-breakpoint
CREATE POLICY "Public read media" ON "public"."media" FOR SELECT TO anon, authenticated USING (true);--> statement-breakpoint
CREATE POLICY "Public read redirects" ON "public"."redirects" FOR SELECT TO anon, authenticated USING (true);--> statement-breakpoint
GRANT SELECT ON "public"."blogs" TO anon, authenticated;--> statement-breakpoint
GRANT SELECT ON "public"."categories" TO anon, authenticated;--> statement-breakpoint
GRANT SELECT ON "public"."tags" TO anon, authenticated;--> statement-breakpoint
GRANT SELECT ON "public"."blog_tags" TO anon, authenticated;--> statement-breakpoint
GRANT SELECT ON "public"."media" TO anon, authenticated;--> statement-breakpoint
GRANT SELECT ON "public"."redirects" TO anon, authenticated;--> statement-breakpoint
INSERT INTO "storage"."buckets" ("id", "name", "public") VALUES ('blog-media', 'blog-media', true) ON CONFLICT ("id") DO NOTHING;--> statement-breakpoint
CREATE POLICY "Public read blog media" ON "storage"."objects" FOR SELECT TO anon, authenticated USING ("bucket_id" = 'blog-media');
