import type { MetadataRoute } from "next";
import { PAGES, getCanonicalUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.filter((page) => page.indexable).map((page) => ({
    url: getCanonicalUrl(page.path),
    lastModified: new Date(page.lastUpdated),
  }));
}
