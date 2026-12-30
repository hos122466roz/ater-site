"use client";

import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";

interface PaginationProps {
  totalCount: number;
  count: number;
  currentPage: number;
}

const Pagination: React.FC<PaginationProps> = ({
  totalCount,
  count,
  currentPage,
}) => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const totalPages = Math.ceil(totalCount / count);

  if (totalPages <= 1) return null;

  const changePage = (page: number) => {
    const params = new URLSearchParams(searchParams.toString());

    params.set("page", page.toString());

    router.push(`?${params.toString()}`);
  };

  return (
    <nav className="mt-10 flex flex-wrap items-center justify-center gap-2" dir="rtl" aria-label="صفحه‌بندی">
      <button
        disabled={currentPage === 1}
        onClick={() => changePage(currentPage - 1)}
        className="flex h-10 w-10 items-center justify-center rounded-lg border disabled:opacity-40"
      >
        <ChevronRight size={18} />
      </button>

      {Array.from({ length: totalPages }, (_, index) => {
        const page = index + 1;

        return (
          <button
            key={page}
            onClick={() => changePage(page)}
            className={`h-10 min-w-10 rounded-lg border px-3 ${
              currentPage === page
                ? "border-primary bg-primary text-bg-secondary"
                : "border-primary/30 bg-bg-card text-text-primary"
            }`}
          >
            {page}
          </button>
        );
      })}

      <button
        disabled={currentPage === totalPages}
        onClick={() => changePage(currentPage + 1)}
        className="flex h-10 w-10 items-center justify-center rounded-lg border disabled:opacity-40"
      >
        <ChevronLeft size={18} />
      </button>
    </nav>
  );
};

export default Pagination;
