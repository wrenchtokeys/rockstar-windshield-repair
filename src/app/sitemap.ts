import type { MetadataRoute } from "next";
import { BUSINESS } from "@/lib/constants";
import { POSTS } from "@/lib/blog-data";
import { TOWNS } from "@/lib/towns";

// The site rebuilds every night, so "now" would tell Google every page changed
// every day and it would stop trusting the date. Bump this when copy changes.
const PAGES_UPDATED = new Date("2026-12-29");

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = `https://${BUSINESS.domain}`;

  // Static routes with per-page priority + change frequency hints.
  const staticRoutes: Array<{
    path: string;
    priority: number;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  }> = [
    { path: "", priority: 1.0, changeFrequency: "weekly" },
    { path: "/services", priority: 0.9, changeFrequency: "monthly" },
    { path: "/fleet-windshield-repair", priority: 0.9, changeFrequency: "monthly" },
    ...TOWNS.map((town) => ({
      path: `/windshield-repair/${town.slug}`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    })),
    { path: "/service-area", priority: 0.8, changeFrequency: "monthly" },
    { path: "/reviews", priority: 0.7, changeFrequency: "weekly" },
    { path: "/gallery", priority: 0.7, changeFrequency: "monthly" },
    { path: "/blog", priority: 0.7, changeFrequency: "weekly" },
    { path: "/about", priority: 0.6, changeFrequency: "yearly" },
    { path: "/faq", priority: 0.6, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.8, changeFrequency: "yearly" },
    { path: "/privacy", priority: 0.2, changeFrequency: "yearly" },
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: PAGES_UPDATED,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const blogEntries: MetadataRoute.Sitemap = POSTS.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.updated),
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  return [...staticEntries, ...blogEntries];
}
