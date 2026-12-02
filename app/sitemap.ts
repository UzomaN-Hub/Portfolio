import type { MetadataRoute } from "next";
import { seo } from "@/lib/data";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${SITE_URL}/`, lastModified: seo.lastModified, changeFrequency: "monthly", priority: 1 }];
}
