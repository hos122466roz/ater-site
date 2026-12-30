import { blogHref, readingTime } from "@/lib/blogs";
import { mediaUrl } from "@/lib/media";
import { Blog } from "@/types/blog";
import { formatPersianDate } from "@/utils/formatPersianDate";
import Image from "next/image";
import Link from "next/link";
import ArticleComments from "./ArticleComments";

const ArticleBody = ({
  blog,
  related,
}: {
  blog: Blog;
  related: Blog[];
}) => {
  const cover = mediaUrl(blog.mainImage?.url);
  const slides = blog.slides || [];

  return (
    <article className="container !pt-36">
      <nav aria-label="مسیر" className="mb-6 text-sm text-text-muted">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="hover:text-primary">
              خانه
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/blog" className="hover:text-primary">
              مجله
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-secondary">{blog.title}</li>
        </ol>
      </nav>

      <header className="mx-auto max-w-3xl">
        <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-text-muted">
          <time dateTime={blog.createdAt}>{formatPersianDate(blog.createdAt)}</time>
          <span>{readingTime(blog.content)} دقیقه مطالعه</span>
        </div>
        <h1 className="font-morabba-bold text-3xl leading-[1.6] text-secondary sm:text-5xl">
          {blog.title}
        </h1>
        {blog.description ? (
          <p className="mt-5 text-lg leading-9 text-text-muted">{blog.description}</p>
        ) : null}
      </header>

      {cover ? (
        <figure className="relative mx-auto mt-8 aspect-[16/8] max-w-5xl overflow-hidden rounded-24">
          <Image
            src={cover}
            alt={blog.title}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-cover"
          />
        </figure>
      ) : null}

      <div
        className="article-body mx-auto mt-10 max-w-3xl"
        dangerouslySetInnerHTML={{ __html: blog.content || "" }}
      />

      {slides.length ? (
        <section className="mx-auto mt-12 max-w-5xl" aria-label="گالری">
          <div className="grid gap-4 sm:grid-cols-2">
            {slides.map((image) => {
              const src = mediaUrl(image.url);
              if (!src) return null;
              return (
                <figure key={image.id} className="overflow-hidden rounded-24 border border-primary/20">
                  <div className="relative aspect-[4/3]">
                    <Image
                      src={src}
                      alt={blog.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                </figure>
              );
            })}
          </div>
        </section>
      ) : null}

      <div className="mx-auto max-w-3xl">
        <ArticleComments blogId={blog.id} />
      </div>

      {related.length ? (
        <section className="mt-16 border-t border-primary/20 pt-10">
          <h2 className="mb-6 font-morabba-medium text-2xl text-secondary">مقاله‌های مرتبط</h2>
          <ul className="grid gap-4 md:grid-cols-3">
            {related.map((item) => (
              <li key={item.id}>
                <Link
                  href={blogHref(item)}
                  className="block rounded-2xl border border-primary/25 bg-bg-card p-5 transition hover:border-primary"
                >
                  <h3 className="font-morabba-medium text-lg leading-8 text-text-primary">
                    {item.title}
                  </h3>
                  {item.description ? (
                    <p className="mt-2 line-clamp-2 text-sm leading-7 text-text-muted">
                      {item.description}
                    </p>
                  ) : null}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </article>
  );
};

export default ArticleBody;
