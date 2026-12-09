import type { NextConfig } from "next";

// `npm run export` builds a fully static site into ./out for any static host.
// Route Handlers (app/api) can't be exported, so export-static.mjs temporarily
// parks the folder as a private `_api` route segment during the build.
const staticExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  ...(staticExport
    ? { output: "export" as const }
    : { cacheComponents: true, partialPrefetching: true }),
  turbopack: {
    root: process.cwd(),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
