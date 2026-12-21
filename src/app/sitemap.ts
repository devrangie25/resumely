import type { MetadataRoute } from "next";

import { INDEXABLE_PUBLIC_PATHS } from "@/lib/seo/public-routes";
import { getSiteUrl } from "@/lib/seo/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  const lastModified = new Date();

  return INDEXABLE_PUBLIC_PATHS.map((path) => ({
    url: path === "/" ? base : `${base}${path}`,
    lastModified,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : path.startsWith("/resume") ? 0.9 : 0.5,
  }));
}