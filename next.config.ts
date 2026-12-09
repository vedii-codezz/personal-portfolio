import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  // CSS inlined into the HTML: the loading overlay paints as soon as the HTML arrives (no stylesheet round trip).
  experimental: { inlineCss: true },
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
