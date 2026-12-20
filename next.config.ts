import type { NextConfig } from "next";

/**
 * Hosting: Hostinger (static files). `next build` writes the whole site as plain HTML to out/,
 * then scripts/gen_htaccess.mjs adds out/.htaccess (redirects from redirects.json, caching, 404, https).
 * The deploy workflow (.github/workflows/deploy-hostinger.yml) uploads out/ by FTP.
 */
const nextConfig: NextConfig = {
  output: "export",
  // Flat URLs with a trailing slash: sewandhoop.com/how-to-sew-a-hem/  ->  out/how-to-sew-a-hem/index.html
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
