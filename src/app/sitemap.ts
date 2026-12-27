import type { MetadataRoute } from "next";

// Required for the static export (npm run export).
export const dynamic = "force-static";
import { brand } from "@/config/brand";
import { locales } from "@/i18n/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = brand.siteUrl.replace(/\/$/, "");
  return locales.flatMap((locale) => [
    { url: `${base}/${locale}/`, changeFrequency: "monthly" as const, priority: 1 },
    { url: `${base}/${locale}/legal/`, changeFrequency: "yearly" as const, priority: 0.3 },
  ]);
}
