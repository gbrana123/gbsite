import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://grownep.com";
  const pages = ["", "/about", "/services", "/blog", "/contact"].map((path, index) => ({ url: `${base}${path}`, changeFrequency: index === 0 ? "weekly" as const : "monthly" as const, priority: index === 0 ? 1 : 0.8 }));
  const articles = blogPosts.map((post) => ({ url: `${base}/blog/${post.slug}`, lastModified: new Date(post.publishedAt), changeFrequency: "monthly" as const, priority: 0.7 }));
  return [...pages, ...articles];
}
