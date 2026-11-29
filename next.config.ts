import type { NextConfig } from "next";

/**
 * `STATIC_EXPORT=1` (set by scripts/build-static.mjs) builds a plain HTML/CSS/JS copy of the
 * site for shared hosting; the default build stays a standalone Node server.
 */
const isStaticExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = isStaticExport
  ? {
      output: "export",
      // Where Next 16 writes the export; build-static.mjs moves it to static-site/.
      // The build itself still uses `.next/`, so `npm run build` runs the export first.
      distDir: ".next-static",
      // Emit `work/index.html` so Apache serves `/work/` without rewrite rules.
      trailingSlash: true,
      // No image optimisation server on static hosting; assets are already web-sized.
      images: { unoptimized: true },
    }
  : {
      output: "standalone",
    };

export default nextConfig;
