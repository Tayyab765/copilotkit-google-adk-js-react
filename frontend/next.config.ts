import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // ...your existing options
  cacheComponents: true,
  // HARNESS: hide the dev "N Issues" badge. With cacheComponents, CopilotKitProvider's
  // Date.now() puts it on every page (FINDINGS minor note); real failures still show in the app and logs.
  devIndicators: false,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // ADK uses Node-only packages that Next.js can't bundle.
  serverExternalPackages: ["@google/adk"],
};

export default nextConfig;
