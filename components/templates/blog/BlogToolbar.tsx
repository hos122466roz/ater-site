import Link from "next/link";

type BlogToolbarProps = {
  search?: string;
  sort?: string;
};

const sorts = [
  { value: "newest", label: "جدیدترین" },
  { value: "oldest", label: "قدیمی‌ترین" },
];

const BlogToolbar = ({ search, sort }: BlogToolbarProps) => {
  const hasFilter = Boolean(search || (sort && sort !== "newest"));

  return (
    <div className="mb-8 space-y-4">
      <form action="/blog" className="flex flex-col gap-3 sm:flex-row">
        <label className="sr-only" htmlFor="blog-search">
          جستجو در مجله
        </label>
        <input
          id="blog-search"
          name="search"
          defaultValue={search}
          placeholder="جستجو در عنوان و متن مقاله‌ها"
          className="h-12 flex-1 rounded-xl border border-primary/30 bg-bg-card px-4 text-sm text-text-primary outline-none placeholder:text-text-muted/70 focus:border-primary"
        />
        <label className="sr-only" htmlFor="blog-sort">
          مرتب‌سازی
        </label>
        <select
          id="blog-sort"
          name="sort"
          defaultValue={sort || "newest"}
          className="h-12 rounded-xl border border-primary/30 bg-bg-card px-4 text-sm text-text-primary outline-none"
        >
          {sorts.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>
        <button
          type="submit"
          className="h-12 rounded-xl bg-primary px-6 text-sm font-medium text-bg-secondary"
        >
          جستجو
        </button>
      </form>

      {hasFilter ? (
        <div className="flex flex-wrap items-center gap-2 text-sm">
          {search ? (
            <span className="rounded-full border border-primary/40 px-3 py-1 text-secondary">
              «{search}»
            </span>
          ) : null}
          <Link href="/blog" className="text-primary underline-offset-4 hover:underline">
            پاک کردن فیلتر
          </Link>
        </div>
      ) : null}
    </div>
  );
};

export default BlogToolbar;
