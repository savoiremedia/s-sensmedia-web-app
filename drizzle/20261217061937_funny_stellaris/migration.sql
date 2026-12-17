CREATE TABLE "location_seo" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"location_id" uuid NOT NULL,
	"service_slug" text NOT NULL,
	"meta_title" text,
	"meta_description" text,
	"keywords" text,
	"canonical_url" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "location_services" (
	"location_id" uuid,
	"service_slug" text,
	CONSTRAINT "location_services_pkey" PRIMARY KEY("location_id","service_slug")
);
--> statement-breakpoint
CREATE TABLE "locations" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"name" text NOT NULL,
	"slug" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX "location_seo_pair_uq" ON "location_seo" ("location_id","service_slug");--> statement-breakpoint
CREATE INDEX "location_services_service_idx" ON "location_services" ("service_slug");--> statement-breakpoint
CREATE UNIQUE INDEX "locations_slug_uq" ON "locations" ("slug");--> statement-breakpoint
ALTER TABLE "location_seo" ADD CONSTRAINT "location_seo_location_id_locations_id_fkey" FOREIGN KEY ("location_id") REFERENCES "locations"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "location_services" ADD CONSTRAINT "location_services_location_id_locations_id_fkey" FOREIGN KEY ("location_id") REFERENCES "locations"("id") ON DELETE CASCADE;