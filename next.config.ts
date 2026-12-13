import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Use the same light 404 for unmatched URLs across both locale layouts.
  experimental: { globalNotFound: true },
  cacheComponents: true,
  partialPrefetching: true,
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
