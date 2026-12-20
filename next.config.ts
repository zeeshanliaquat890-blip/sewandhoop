import type { NextConfig } from "next";
import fs from "node:fs";
import path from "node:path";

/**
 * Two ways to host the same site:
 *  - Hostinger Git deploy (default): a normal Next.js build run with `next start`. Redirects and headers below.
 *  - Static files (STATIC_EXPORT=1, used by .github/workflows/deploy-hostinger.yml): `next build` writes plain
 *    HTML to out/ and scripts/gen_htaccess.mjs adds out/.htaccess with the same redirects and headers.
 */
const isExport = process.env.STATIC_EXPORT === "1";
const { redirects: REDIRECTS } = JSON.parse(fs.readFileSync(path.join(process.cwd(), "redirects.json"), "utf8")) as {
  redirects: { from: string; to: string }[];
};
const indexing = /allowIndexing:\s*true/.test(fs.readFileSync(path.join(process.cwd(), "site.config.ts"), "utf8"));

const nextConfig: NextConfig = {
  ...(isExport ? { output: "export" as const } : {}),
  // Flat URLs with a trailing slash: sewandhoop.com/how-to-sew-a-hem/
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  reactStrictMode: true,
  ...(isExport
    ? {}
    : {
        async redirects() {
          return REDIRECTS.map((r) => ({ source: r.from, destination: r.to, permanent: true }));
        },
        async headers() {
          return [
            ...(indexing ? [] : [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }]),
            {
              source: "/:all*(svg|png|jpg|jpeg|webp|avif|woff2|ico)",
              headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
            },
          ];
        },
      }),
};

export default nextConfig;
