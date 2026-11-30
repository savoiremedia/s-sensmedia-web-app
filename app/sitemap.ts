import type { MetadataRoute } from "next";
import { getPublicBlogData } from "@/lib/blogs/public";

const baseUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.s-sensemedia.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const routes = [
    "/",
    "/our-story",
    "/portfolio",
    "/blogs",
    "/contact-us",
    "/work-with-us/careers",
    "/work-with-us/refer-&-earn",
    "/work-with-us/meet-the-team",
    "/services/business-services/brand-management",
    "/services/business-services/consultant",
    "/services/business-services/graphic-designing-&-video-editing",
    "/services/digital-marketing-services/affiliate-marketing",
    "/services/digital-marketing-services/ecommerce-marketing",
    "/services/digital-marketing-services/influencer-marketing",
    "/services/digital-marketing-services/paid-advertising",
    "/services/digital-marketing-services/social-media-marketing",
    "/services/digital-marketing-services/social-media-optimization",
    "/services/web-services/designing-development",
    "/services/web-services/search-engine-marketing",
    "/services/web-services/search-engine-optimization",
  ];

  const staticEntries: MetadataRoute.Sitemap = routes.map((route) => ({
    url: `${baseUrl}${route.replace(/&/g, "&amp;")}`,
  }));

  // Published posts come from Postgres, so newly published articles appear in
  // the sitemap without a redeploy.
  const { posts } = await getPublicBlogData();
  const blogEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${baseUrl}/blogs/${post.slug.replace(/&/g, "&amp;")}`,
    lastModified: post.date,
  }));

  return [...staticEntries, ...blogEntries];
}
