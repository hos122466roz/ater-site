import TitlePage from "@/components/common/title/TitlePage";
import BlogCard from "@/components/templates/blog/BlogCard";
import { getBlogs } from "@/lib/blogs";
import { Blog } from "@/types/blog";
import Link from "next/link";

const HomeBlog = async () => {
  let blogs: Blog[] = [];

  try {
    blogs = (await getBlogs()).slice(0, 3);
  } catch {
    return null;
  }

  if (blogs.length === 0) return null;

  return (
    <section className="container">
      <TitlePage
        title="مجله آتر"
        dec="تازه‌ترین مقاله‌ها درباره عود، رایحه و فرهنگ شرقی"
      />

      <div className="my-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {blogs.map((blog) => (
          <BlogCard key={blog.id} blog={blog} />
        ))}
      </div>

      <div className="flex justify-center">
        <Link
          href="/blog"
          className="rounded-12 border border-primary px-6 py-3 font-dana text-primary transition hover:bg-primary hover:text-bg-primary"
        >
          مشاهده مجله
        </Link>
      </div>
    </section>
  );
};

export default HomeBlog;
