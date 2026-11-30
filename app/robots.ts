import type { MetadataRoute } from "next";

const baseUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.s-sensemedia.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "Googlebot",
        allow: "/",
        disallow: ["/admin/", "/admin/dashboard/", "/admin/login/"],
      },
      {
        userAgent: "Bingbot",
        allow: "/",
        disallow: ["/admin/", "/admin/dashboard/", "/admin/login/"],
      },
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin/", "/admin/dashboard/", "/admin/login/"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
