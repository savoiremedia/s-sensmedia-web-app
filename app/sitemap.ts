import fs from "node:fs/promises";
import type { MetadataRoute } from "next";
import path from "node:path";
import { getPublicBlogData } from "@/lib/blogs/public";
import { listPublishedServiceLocations } from "@/lib/services/load";
import { listServiceDefinitions } from "@/lib/services/registry";

const baseUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.s-sensemedia.com";

// Route → page.tsx file (relative to app/(website)) so we can surface each
// page's real modification time as <lastmod>.
const staticPages: Record<string, string> = {
  "/": "page.tsx",
  "/our-story": "our-story/page.tsx",
  "/portfolio": "portfolio/page.tsx",
  "/blogs": "blogs/page.tsx",
  "/contact-us": "contact-us/page.tsx",
  "/work-with-us/careers": "work-with-us/careers/page.tsx",
  "/work-with-us/refer-&-earn": "work-with-us/refer-&-earn/page.tsx",
  "/work-with-us/meet-the-team": "work-with-us/meet-the-team/page.tsx",
  "/services/business-services/brand-management":
    "services/business-services/brand-management/page.tsx",
  "/services/business-services/consultant":
    "services/business-services/consultant/page.tsx",
  "/services/business-services/graphic-designing-&-video-editing":
    "services/business-services/graphic-designing-&-video-editing/page.tsx",
  "/services/digital-marketing-services/affiliate-marketing":
    "services/digital-marketing-services/affiliate-marketing/page.tsx",
  "/services/digital-marketing-services/ecommerce-marketing":
    "services/digital-marketing-services/ecommerce-marketing/page.tsx",
  "/services/digital-marketing-services/influencer-marketing":
    "services/digital-marketing-services/influencer-marketing/page.tsx",
  "/services/digital-marketing-services/paid-advertising":
    "services/digital-marketing-services/paid-advertising/page.tsx",
  "/services/digital-marketing-services/social-media-marketing":
    "services/digital-marketing-services/social-media-marketing/page.tsx",
  "/services/digital-marketing-services/social-media-optimization":
    "services/digital-marketing-services/social-media-optimization/page.tsx",
  "/services/web-services/designing-development":
    "services/web-services/designing-development/page.tsx",
  "/services/web-services/search-engine-marketing":
    "services/web-services/search-engine-marketing/page.tsx",
  "/services/web-services/search-engine-optimization":
    "services/web-services/search-engine-optimization/page.tsx",
};

const routes = Object.keys(staticPages);
const websiteDir = path.join(process.cwd(), "app", "(website)");

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticEntries: MetadataRoute.Sitemap = await Promise.all(
    routes.map(async (route) => {
      let lastModified: Date | undefined;
      const rel = staticPages[route];
      if (rel) {
        try {
          const stat = await fs.stat(path.join(websiteDir, rel));
          lastModified = stat.mtime;
        } catch {
          // file missing: omit lastmod rather than failing the build
        }
      }
      return {
        url: `${baseUrl}${route.replace(/&/g, "&amp;")}`,
        ...(lastModified ? { lastModified } : {}),
      };
    }),
  );

  // Published posts come from Postgres, so newly published articles appear in
  // the sitemap without a redeploy.
  const { posts } = await getPublicBlogData();
  const blogEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${baseUrl}/blogs/${post.slug.replace(/&/g, "&amp;")}`,
    lastModified: post.date,
  }));

  // Published location variants come from Postgres (like blogs) so newly
  // published service pages appear without a redeploy.
  const definitionsByKey = new Map(
    listServiceDefinitions().map((def) => [def.key, def]),
  );
  const serviceLocationEntries: MetadataRoute.Sitemap = (
    await listPublishedServiceLocations()
  ).flatMap((row) => {
    const def = definitionsByKey.get(row.serviceKey);
    if (!def) return [];
    return [
      {
        url: `${baseUrl}${def.baseHref}/${row.locationSlug}`.replace(
          /&/g,
          "&amp;",
        ),
      },
    ];
  });

  return [...staticEntries, ...blogEntries, ...serviceLocationEntries];
}
