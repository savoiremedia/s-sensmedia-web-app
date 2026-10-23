import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    // Stock photography used across the marketing pages.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/photo-**",
      },
    ],
  },
  experimental: {
    agentFeedback: true,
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
        source: "/study/case-studies/:path*",
        destination: "/portfolio/case-studies/:path*",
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
};

export default nextConfig;
