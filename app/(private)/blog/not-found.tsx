import Link from "next/link";

const NotFound = () => {
  return (
    <main className="container flex min-h-[60vh] flex-col items-center justify-center pt-28 text-center">
      <h1 className="font-morabba-bold text-4xl text-secondary">مقاله پیدا نشد</h1>
      <p className="mt-4 text-text-muted">این آدرس در مجله آتر وجود ندارد.</p>
      <Link
        href="/blog"
        className="mt-6 rounded-xl bg-primary px-5 py-3 text-sm text-bg-secondary"
      >
        بازگشت به مجله
      </Link>
    </main>
  );
};

export default NotFound;
