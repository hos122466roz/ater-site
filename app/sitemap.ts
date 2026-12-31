import { exploreHref, getAllExplorePosts } from "@/lib/explore";
import { blogHref, getBlogs } from "@/lib/blogs";
import { mediaUrl } from "@/lib/media";
import { getProducts, productHref, productImage } from "@/lib/products";
import { absoluteUrl } from "@/lib/site";
import type { MetadataRoute } from "next";

export const revalidate = 120;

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
      url: absoluteUrl("/explore"),
      changeFrequency: "daily",
      priority: 0.7,
    },
    {
      url: absoluteUrl("/about"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: absoluteUrl("/gift-page"),
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];

  const [products, blogs, explore] = await Promise.all([
    getProducts().catch(() => []),
    getBlogs().catch(() => []),
    getAllExplorePosts().catch(() => []),
  ]);

  const productRoutes: MetadataRoute.Sitemap = products.map((product) => {
    const image = mediaUrl(productImage(product));

    return {
      url: absoluteUrl(productHref(product)),
      lastModified: product.updatedAt || product.createdAt,
      changeFrequency: "weekly",
      priority: 0.8,
      ...(image ? { images: [image] } : {}),
    };
  });

  const exploreRoutes: MetadataRoute.Sitemap = explore.map((post) => ({
    url: absoluteUrl(exploreHref(post)),
    lastModified: post.createdAt,
    changeFrequency: "weekly",
    priority: 0.6,
    ...(post.cover ? { images: [post.cover] } : {}),
  }));

  const blogRoutes: MetadataRoute.Sitemap = blogs.map((blog) => {
    const image = mediaUrl(blog.mainImage?.url);

    return {
      url: absoluteUrl(blogHref(blog)),
      lastModified: blog.updatedAt || blog.createdAt,
      changeFrequency: "weekly",
      priority: 0.7,
      ...(image ? { images: [image] } : {}),
    };
  });

  return [...staticRoutes, ...productRoutes, ...blogRoutes, ...exploreRoutes];
}
