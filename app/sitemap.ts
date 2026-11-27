import type { MetadataRoute } from "next";
import { profile } from "@/lib/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: profile.siteUrl, lastModified: new Date("2026-11-26"), changeFrequency: "monthly", priority: 1 }];
}
