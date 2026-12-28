import type { NextConfig } from "next";
import { isIndexable, siteUrl } from "./src/lib/env";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  ...(isIndexable ? [] : [{ key: "X-Robots-Tag", value: "noindex" }]),
];

const nextConfig: NextConfig = {
  // Every page is prerendered at build time, so Cache Components is left off on purpose:
  // it keeps routing simple and unknown URLs return a real 404 status.
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
  // One public address. If Vercel is ever set to send revbuild.vn to www, remove this or the two will loop.
  async redirects() {
    return [{ source: "/:path*", has: [{ type: "host", value: "www.revbuild.vn" }], destination: `${siteUrl}/:path*`, permanent: true }];
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
