import { blogHref, readingTime } from "@/lib/blogs";
import { mediaUrl } from "@/lib/media";
import { Blog } from "@/types/blog";
import { formatPersianDate } from "@/utils/formatPersianDate";
import Image from "next/image";
import Link from "next/link";

const BlogCard = ({
  blog,
  featured = false,
}: {
  blog: Blog;
  featured?: boolean;
}) => {
  const image = mediaUrl(blog.mainImage?.url);
  const href = blogHref(blog);

  return (
    <article
      className={`group overflow-hidden rounded-24 border border-primary/15 bg-bg-card transition duration-300 hover:border-primary/45 ${
        featured ? "grid md:grid-cols-2" : "flex h-full flex-col"
      }`}
    >
      <Link
        href={href}
        className={`relative block overflow-hidden ${featured ? "min-h-72" : "h-56"}`}
      >
        {image ? (
          <Image
            src={image}
            alt={blog.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-[#3a2c1c] via-bg-surface to-bg-primary" />
        )}
      </Link>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-text-muted">
          <time dateTime={blog.createdAt}>{formatPersianDate(blog.createdAt)}</time>
          <span>{readingTime(blog.content)} دقیقه مطالعه</span>
        </div>

        <h2 className="font-morabba-medium text-xl leading-9 text-text-primary">
          <Link href={href} className="hover:text-secondary">
            {blog.title}
          </Link>
        </h2>

        {blog.description ? (
          <p className="line-clamp-3 text-sm leading-7 text-text-muted">
            {blog.description}
          </p>
        ) : null}
      </div>
    </article>
  );
};

export default BlogCard;
