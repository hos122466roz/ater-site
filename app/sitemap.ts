import { blogHref, getBlogs } from "@/lib/blogs";
import { absoluteUrl } from "@/lib/site";
import type { MetadataRoute } from "next";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl("/"),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: absoluteUrl("/products"),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: absoluteUrl("/blog"),
      changeFrequency: "daily",
      priority: 0.8,
    },
    {
      url: absoluteUrl("/gift-page"),
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];

  try {
    const blogs = await getBlogs();
    const blogRoutes: MetadataRoute.Sitemap = blogs.map((blog) => ({
      url: absoluteUrl(blogHref(blog)),
      lastModified: new Date(blog.updatedAt || blog.createdAt),
      changeFrequency: "weekly",
      priority: 0.7,
    }));

    return [...staticRoutes, ...blogRoutes];
  } catch {
    return staticRoutes;
  }
}
