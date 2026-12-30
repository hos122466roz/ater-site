"use client";

import { RefreshCcw } from "lucide-react";

const BlogError = ({ reset }: { error: Error; reset: () => void }) => {
  return (
    <main className="container flex min-h-[60vh] flex-col items-center justify-center pt-28 text-center">
      <h1 className="font-morabba-bold text-3xl text-secondary">مجله در دسترس نیست</h1>
      <p className="mt-4 max-w-md text-text-muted">
        دریافت مقاله‌ها با مشکل روبه‌رو شد. اتصال سرور را بررسی کنید و دوباره تلاش کنید.
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-6 flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm text-bg-secondary"
      >
        <RefreshCcw size={16} />
        تلاش مجدد
      </button>
    </main>
  );
};

export default BlogError;
