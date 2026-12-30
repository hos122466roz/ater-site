"use client";

import React from "react";
import { RefreshCcw } from "lucide-react";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

const ErrorPage = ({ error, reset }: ErrorPageProps) => {
  console.error(error);

  return (
    <div
      className="flex min-h-[60vh] items-center justify-center px-4"
      dir="rtl"
    >
      <div className="flex max-w-md flex-col items-center text-center">
        <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-red-100 text-red-500">
          <span className="text-2xl">!</span>
        </div>

        <h2 className="mb-2 text-xl text-primary font-bold">مشکلی پیش آمده است</h2>

        <p className="mb-6 text-sm text-gray-500">
          در دریافت اطلاعات محصولات مشکلی پیش آمد. لطفاً دوباره تلاش کنید.
        </p>

        <button
          onClick={reset}
          className="flex items-center gap-2 rounded-lg bg-primary/10 px-5 py-3 text-sm text-white transition hover:opacity-80"
        >
          <RefreshCcw size={17} />
          تلاش مجدد
        </button>
      </div>
    </div>
  );
};

export default ErrorPage;
