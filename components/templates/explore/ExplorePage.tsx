"use client";

import { ExploreMediaType, ExplorePost } from "@/types/explore";
import { Plus } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import ExploreCard from "./ExploreCard";
import ExploreUploadModal from "./ExploreUploadModal";

type Filter = "all" | ExploreMediaType;

const filters: { id: Filter; label: string; href: string }[] = [
  { id: "all", label: "همه", href: "/explore" },
  { id: "image", label: "عکس", href: "/explore?type=image" },
  { id: "video", label: "ویدیو", href: "/explore?type=video" },
];

type ExplorePageProps = {
  posts: ExplorePost[];
  filter: Filter;
  error?: boolean;
};

const ExplorePage = ({ posts, filter, error }: ExplorePageProps) => {
  const [uploadOpen, setUploadOpen] = useState(false);

  return (
    <div className="container !pt-28">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-2 text-sm text-primary">از نگاه شما</p>
          <h1 className="font-morabba-bold text-3xl text-secondary sm:text-4xl">
            گالری تجربه‌ها
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-8 text-text-muted">
            عکس و ویدیوهای رضایت مشتری و لحظه‌هایی که خودتان ساختید. روی هر کارت
            بزنید تا صفحه همان پست، اسلاید عکس‌ها و کامنت‌ها را ببینید.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setUploadOpen(true)}
          className="inline-flex items-center justify-center gap-2 rounded-12 bg-primary px-4 py-3 font-dana-demibold text-sm text-bg-primary"
        >
          <Plus size={16} />
          بارگذاری عکس یا ویدیو
        </button>
      </div>

      <div className="mb-6 flex gap-2">
        {filters.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            className={`rounded-full border px-4 py-1.5 text-sm transition ${
              filter === item.id
                ? "border-primary bg-primary text-bg-primary"
                : "border-primary/25 text-secondary hover:border-primary/50"
            }`}
          >
            {item.label}
          </Link>
        ))}
      </div>

      {error ? (
        <p className="rounded-24 border border-primary/15 bg-bg-card px-6 py-16 text-center text-text-muted">
          دریافت پست‌ها انجام نشد. کمی بعد دوباره تلاش کنید.
        </p>
      ) : posts.length ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {posts.map((post, index) => (
            <ExploreCard key={post.id} post={post} index={index} />
          ))}
        </div>
      ) : (
        <p className="rounded-24 border border-primary/15 bg-bg-card px-6 py-16 text-center text-text-muted">
          موردی برای نمایش نیست.
        </p>
      )}

      {uploadOpen ? (
        <ExploreUploadModal onClose={() => setUploadOpen(false)} />
      ) : null}
    </div>
  );
};

export default ExplorePage;
