import type { MetadataRoute } from "next";

// Required for the static export (npm run export).
export const dynamic = "force-static";
import { brand } from "@/config/brand";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${brand.siteUrl.replace(/\/$/, "")}/sitemap.xml`,
  };
}
