import type { MetadataRoute } from "next";
import { getAllBlogs } from "@/lib/blogs";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://libream.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/our-lab",
    "/services",
    "/solutions",
    "/why-us",
    "/blog",
    "/build-with-us",
    "/contact",
  ].map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: (route === "" || route === "/blog"
      ? "weekly"
      : "monthly") as "weekly" | "monthly",
    priority: route === "" ? 1 : 0.8,
  }));

  const blogRoutes = getAllBlogs().map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...blogRoutes];
}
