import BlogCard from "@/components/templates/blog/BlogCard";
import BlogToolbar from "@/components/templates/blog/BlogToolbar";
import JsonLd from "@/components/common/seo/JsonLd";
import Pagination from "@/components/common/pagination/Pagination";
import { blogHref, getBlogList } from "@/lib/blogs";
import { absoluteUrl, siteUrl } from "@/lib/site";
import type { Metadata } from "next";

export const revalidate = 120;

type BlogPageProps = {
  searchParams: Promise<{
    page?: string;
    search?: string;
    sort?: string;
  }>;
};

const description =
  "مجله آتر؛ مقاله‌هایی درباره عود طبیعی عمان، رایحه، روش نگهداری و فرهنگ شرقی.";

function listPath(params: { page?: string; search?: string; sort?: string }) {
  const query = new URLSearchParams();
  if (params.search) query.set("search", params.search);
  if (params.sort && params.sort !== "newest") query.set("sort", params.sort);
  if (params.page && params.page !== "1") query.set("page", params.page);
  const value = query.toString();
  return value ? `/blog?${value}` : "/blog";
}

export async function generateMetadata({
  searchParams,
}: BlogPageProps): Promise<Metadata> {
  const params = await searchParams;
  const page = Math.max(Number(params.page) || 1, 1);
  const path = listPath({ ...params, page: String(page) });
  const indexable = !params.search && page === 1;

  return {
    title: "مجله آتر",
    description,
    alternates: {
      canonical: absoluteUrl(path),
    },
    openGraph: {
      type: "website",
      locale: "fa_IR",
      url: absoluteUrl(path),
      title: "مجله آتر",
      description,
      siteName: "آتر",
    },
    robots: {
      index: indexable,
      follow: true,
    },
  };
}

const Page = async ({ searchParams }: BlogPageProps) => {
  const params = await searchParams;
  const page = Math.max(Number(params.page) || 1, 1);
  const limit = 9;
  const response = await getBlogList({
    page,
    limit,
    search: params.search,
    sort: params.sort,
  });

  const featuredBlog =
    page === 1 && !params.search ? response.blogs[0] : undefined;
  const blogs = featuredBlog
    ? response.blogs.filter((item) => item.id !== featuredBlog.id)
    : response.blogs;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "مجله آتر",
    description,
    url: absoluteUrl("/blog"),
    inLanguage: "fa-IR",
    publisher: {
      "@type": "Organization",
      name: "آتر",
      url: siteUrl(),
    },
    blogPost: response.blogs.map((blog) => ({
      "@type": "BlogPosting",
      headline: blog.title,
      url: absoluteUrl(blogHref(blog)),
      datePublished: blog.createdAt,
      description: blog.description,
    })),
  };

  return (
    <main>
      <JsonLd data={jsonLd} />
      <header className="border-b border-primary/20 bg-bg-primary pt-32 pb-10">
        <div className="container !py-0">
          <p className="mb-3 text-sm text-primary">مجله آتر</p>
          <h1 className="font-morabba-bold text-4xl text-secondary sm:text-6xl">
            روایت عود و رایحه
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-9 text-text-muted">
            {description}
          </p>
        </div>
      </header>

      <div className="container">
        <BlogToolbar search={params.search} sort={params.sort} />

        {featuredBlog ? (
          <div className="mb-8">
            <BlogCard blog={featuredBlog} featured />
          </div>
        ) : null}

        {blogs.length || featuredBlog ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {blogs.map((blog) => (
              <BlogCard key={blog.id} blog={blog} />
            ))}
          </div>
        ) : (
          <p className="rounded-24 border border-primary/20 bg-bg-card px-6 py-16 text-center text-text-muted">
            مقاله‌ای با این مشخصات پیدا نشد.
          </p>
        )}

        <Pagination
          totalCount={response.pagination.total}
          count={limit}
          currentPage={response.pagination.page}
        />
      </div>
    </main>
  );
};

export default Page;
