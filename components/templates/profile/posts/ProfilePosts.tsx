"use client";

import ErrorState from "@/components/common/error-state/ErrorState";
import Spinner from "@/components/common/spinner/Spinner";
import { Api } from "@/config/api";
import { useFetchData } from "@/hooks/useFetchData";
import { exploreHref, withExploreMedia } from "@/lib/explore";
import { ExploreListResponse, ExplorePost } from "@/types/explore";
import { formatPersianDate } from "@/utils/formatPersianDate";
import { CheckCircle2, Clock3, Images, MessageCircle } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import SectionHeader from "../SectionHeader";
import OrderStat from "../orders/OrderStat";

type Filter = "all" | "active" | "inactive";

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "همه" },
  { id: "active", label: "منتشر شده" },
  { id: "inactive", label: "در انتظار تایید" },
];

const ProfilePosts = () => {
  const [filter, setFilter] = useState<Filter>("all");
  const { data, loading, error, refetch } = useFetchData<ExploreListResponse>(
    `${Api.gallery.mine}?limit=50`,
  );

  const allPosts = useMemo(
    () => (data?.posts ?? []).map(withExploreMedia),
    [data],
  );

  const posts = useMemo(() => {
    if (filter === "active") return allPosts.filter((post) => post.isActive);
    if (filter === "inactive") return allPosts.filter((post) => !post.isActive);
    return allPosts;
  }, [allPosts, filter]);

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center">
        <Spinner />
      </div>
    );
  }

  if (error) {
    return (
      <ErrorState
        title="خطا در دریافت پست‌ها"
        message={error}
        onRetry={refetch}
      />
    );
  }

  const activeCount = allPosts.filter((post) => post.isActive).length;
  const pendingCount = allPosts.filter((post) => !post.isActive).length;

  return (
    <div className="space-y-6">
      <SectionHeader
        title="پست‌های من"
        description="عکس و ویدیوهایی که در گالری از نگاه شما فرستاده‌اید."
      />

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        <OrderStat icon={Images} title="کل پست‌ها" value={allPosts.length} />
        <OrderStat icon={CheckCircle2} title="منتشر شده" value={activeCount} />
        <OrderStat icon={Clock3} title="در انتظار تایید" value={pendingCount} />
      </div>

      <div className="flex flex-wrap gap-2">
        {filters.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setFilter(item.id)}
            className={`rounded-full border px-4 py-1.5 text-sm transition ${
              filter === item.id
                ? "border-primary bg-primary text-bg-secondary"
                : "border-primary/25 text-text-muted hover:border-primary/50"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {posts.length === 0 ? (
        <div className="rounded-3xl border border-primary/25 bg-bg-card px-6 py-16 text-center text-text-muted">
          {allPosts.length === 0
            ? "هنوز پستی ثبت نکرده‌اید."
            : "در این فیلتر پستی نیست."}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {posts.map((post) => (
            <ProfilePostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
};

const ProfilePostCard = ({ post }: { post: ExplorePost }) => {
  const cover = post.cover || post.media[0];

  return (
    <Link
      href={exploreHref(post)}
      className="overflow-hidden rounded-3xl border border-primary/25 bg-bg-card transition hover:border-primary"
    >
      <div className="relative aspect-[16/10] bg-bg-secondary">
        {post.type === "video" ? (
          <video
            src={post.media[0]}
            poster={post.cover && post.cover !== post.media[0] ? post.cover : undefined}
            muted
            playsInline
            preload="metadata"
            className="h-full w-full object-cover"
          />
        ) : (
          <img src={cover} alt={post.title} className="h-full w-full object-cover" />
        )}
        <span
          className={`absolute right-3 top-3 rounded-full px-2.5 py-1 text-[11px] ${
            post.isActive
              ? "bg-emerald-950/70 text-emerald-300"
              : "bg-yellow-950/70 text-yellow-300"
          }`}
        >
          {post.isActive ? "منتشر شده" : "در انتظار تایید"}
        </span>
      </div>

      <div className="space-y-2 p-4">
        <h3 className="font-bold text-text-primary">{post.title}</h3>
        <p className="line-clamp-2 text-sm leading-7 text-text-muted">
          {post.caption}
        </p>
        <div className="flex items-center justify-between text-xs text-text-muted">
          <span>{formatPersianDate(post.createdAt)}</span>
          <span className="inline-flex items-center gap-1">
            <MessageCircle size={13} />
            {post.commentCount ?? 0}
          </span>
        </div>
      </div>
    </Link>
  );
};

export default ProfilePosts;
