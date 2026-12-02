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
    ];
  },
};

export default nextConfig;
