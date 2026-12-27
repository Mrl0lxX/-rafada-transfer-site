import type { NextConfig } from "next";

/**
 * Two targets from one codebase:
 *   npm run build    server build (Vercel, Node host) with a real "/" redirect
 *   npm run export   static export to ./out for Netlify Drop or any static host
 */
const isExport = process.env.NEXT_EXPORT === "1";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Real directories: /ar/index.html rather than /ar.html.
  trailingSlash: true,
  ...(isExport
    ? { output: "export" as const, images: { unoptimized: true } }
    : {
        async redirects() {
          return [{ source: "/", destination: "/ar", permanent: false }];
        },
      }),
};

export default nextConfig;
