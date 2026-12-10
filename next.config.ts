import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "scontent-maa3-3.cdninstagram.com",
      },
      {
        protocol: "https",
        hostname: "scontent-maa3-1.cdninstagram.com",
      },
      {
        protocol: "https",
        hostname: "scontent-maa3-2.cdninstagram.com",
      },
      {
        protocol: "https",
        hostname: "scontent-maa5-1.cdninstagram.com",
      },
      {
        protocol: "https",
        hostname: "scontent-maa5-2.cdninstagram.com",
      },
    ],
  },
};

export default nextConfig;
