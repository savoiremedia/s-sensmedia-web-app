import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/photo-**",
      },
    ],
  },
  experimental: {
    agentUpgrade: "security",
    agentFeedback: true,
    serverActions: {
      // Cover uploads are sent through Server Actions (multipart-ish body with
      // the File) and are capped at 1 MB, so allow headroom well above that.
      bodySizeLimit: 5 * 1024 * 1024,
    },
  },
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [
      // The Study section was split: blogs live at /blogs, work at /portfolio.
      {
        source: "/study/blogs/:path*",
        destination: "/blogs/:path*",
        permanent: true,
      },
      {
        source: "/study/:path*",
        destination: "/portfolio/:path*",
        permanent: true,
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    // Dev chunk URLs are stable across rebuilds but their contents change, so
    // an immutable year-long cache serves stale chunks and breaks HMR
    // ("module factory is not available"). Only cache-bust in production.
    const immutable = process.env.NODE_ENV === "production";
    const staticRoutes = immutable
      ? [
          {
            source: "/assets/:path*",
            headers: [
              {
                key: "Cache-Control",
                value: "public, max-age=31536000, immutable",
              },
            ],
          },
          {
            source: "/_next/static/:path*",
            headers: [
              {
                key: "Cache-Control",
                value: "public, max-age=31536000, immutable",
              },
            ],
          },
        ]
      : [];
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-DNS-Prefetch-Control",
            value: "on",
          },
        ],
      },
      ...staticRoutes,
    ];
  },
};

export default nextConfig;
