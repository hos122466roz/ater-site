import ArticleBody from "@/components/templates/blog/ArticleBody";
import JsonLd from "@/components/common/seo/JsonLd";
import { blogHref, getBlogById, getBlogs } from "@/lib/blogs";
import { mediaUrl } from "@/lib/media";
import { absoluteUrl, siteUrl } from "@/lib/site";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const revalidate = 120;

type PageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const blog = await getBlogById(id);

  if (!blog) {
    return {
      title: "مقاله پیدا نشد",
      robots: { index: false, follow: false },
    };
  }

  const url = absoluteUrl(blogHref(blog));
  const image = mediaUrl(blog.mainImage?.url);
  const description = blog.description || `مقاله ${blog.title} در مجله آتر`;

  return {
    title: blog.title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      locale: "fa_IR",
      url,
      title: blog.title,
      description,
      siteName: "آتر",
      publishedTime: blog.createdAt,
      modifiedTime: blog.updatedAt,
      images: image ? [{ url: image, alt: blog.title }] : undefined,
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title: blog.title,
      description,
      images: image ? [image] : undefined,
    },
    robots: { index: true, follow: true },
  };
}

const Page = async ({ params }: PageProps) => {
  const { id } = await params;
  const blog = await getBlogById(id);
  if (!blog) notFound();

  const related = (await getBlogs())
    .filter((item) => item.id !== blog.id)
    .slice(0, 3);

  const pageUrl = absoluteUrl(blogHref(blog));
  const image = mediaUrl(blog.mainImage?.url);
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      mainEntityOfPage: pageUrl,
      headline: blog.title,
      description: blog.description,
      image: image ? [image] : undefined,
      datePublished: blog.createdAt,
      dateModified: blog.updatedAt,
      inLanguage: "fa-IR",
      wordCount: blog.content
        ? blog.content.replace(/<[^>]*>/g, " ").trim().split(/\s+/).length
        : undefined,
      publisher: {
        "@type": "Organization",
        name: "آتر",
        url: siteUrl(),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "خانه", item: siteUrl() },
        { "@type": "ListItem", position: 2, name: "مجله", item: absoluteUrl("/blog") },
        { "@type": "ListItem", position: 3, name: blog.title, item: pageUrl },
      ],
    },
  ];

  return (
    <main>
      <JsonLd data={jsonLd} />
      <ArticleBody blog={blog} related={related} />
    </main>
  );
};

export default Page;
