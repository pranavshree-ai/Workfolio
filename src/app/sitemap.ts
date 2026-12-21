import type { MetadataRoute } from "next";
import { COLLECTIONS, getAllContent, getAllTopics } from "@/lib/content";
import { KNOWLEDGE_CATEGORIES, SITE_CONFIG } from "@/lib/site";
import { contentHref } from "@/lib/utils";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.url;
  const now = new Date();

  const staticRoutes = [
    "/",
    "/articles",
    "/research",
    "/notes",
    "/experiments",
    "/case-studies",
    "/library",
    "/collections",
    "/topics",
    "/archive",
    "/about",
    "/contact",
    "/editorial-policy",
    "/privacy",
  ].map((route) => ({
    url: `${base}${route === "/" ? "" : route}`,
    lastModified: now,
    changeFrequency: route === "/" ? ("weekly" as const) : ("monthly" as const),
    priority: route === "/" ? 1 : 0.8,
  }));

  const contentRoutes = getAllContent({ includeDrafts: false }).map((item) => ({
    url: `${base}${contentHref(item.type, item.slug)}`,
    lastModified: new Date(item.updated || item.date),
    changeFrequency: "monthly" as const,
    priority: item.type === "research" ? 0.9 : 0.75,
  }));

  const collectionRoutes = COLLECTIONS.map((col) => ({
    url: `${base}/collections/${col.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.65,
  }));

  const topicSlugs = new Set<string>([
    ...KNOWLEDGE_CATEGORIES.map((c) => c.slug),
    ...getAllTopics().map((t) => t.slug),
  ]);
  const topicRoutes = Array.from(topicSlugs).map((slug) => ({
    url: `${base}/topics/${slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...contentRoutes, ...collectionRoutes, ...topicRoutes];
}
