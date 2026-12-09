import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  // *.dev.tsx pages (the /type-specimen test page) exist only in `next dev`, never in the production build.
  pageExtensions: process.env.NODE_ENV === "production" ? ["tsx", "ts"] : ["dev.tsx", "tsx", "ts"],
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
