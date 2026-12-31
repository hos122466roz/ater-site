import ExploreComments from "@/components/templates/explore/ExploreComments";
import ExploreMedia from "@/components/templates/explore/ExploreMedia";
import { ExplorePost } from "@/types/explore";
import { formatPersianDate } from "@/utils/formatPersianDate";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const ExplorePostView = ({ post }: { post: ExplorePost }) => {
  const isRose = post.id % 2 === 1;
  const accent = isRose ? "bg-accent-rose" : "bg-accent-teal";
  const accentLine = isRose ? "bg-accent-rose/70" : "bg-accent-teal/70";

  return (
    <div className="container !pt-28">
      <Link
        href="/explore"
        className="mb-6 inline-flex items-center gap-2 text-sm text-primary"
      >
        <ArrowRight size={16} />
        بازگشت به گالری
      </Link>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(280px,0.8fr)]">
        <ExploreMedia post={post} />

        <aside className="rounded-24 border border-primary/15 bg-bg-card p-5">
          <div className={`mb-4 h-0.5 w-12 rounded-full ${accentLine}`} />
          <div className="flex items-center gap-3">
            <span
              className={`flex h-12 w-12 items-center justify-center rounded-full text-sm text-white ${accent}`}
            >
              {post.author.trim().slice(0, 1)}
            </span>
            <div>
              <p className="font-dana-demibold text-text-primary">{post.author}</p>
              <p className="mt-0.5 text-xs text-text-muted">
                {formatPersianDate(post.createdAt)}
              </p>
            </div>
          </div>

          <h1 className="mt-5 font-morabba-bold text-3xl text-secondary">
            {post.title}
          </h1>
          <p className="mt-4 text-sm leading-8 text-text-primary">{post.caption}</p>
          <p className="mt-6 text-xs text-text-muted">
            {post.type === "video" ? "ویدیو" : `${post.media.length} عکس`}
          </p>
          {post.isActive === false ? (
            <p className="mt-4 rounded-12 border border-primary/15 bg-bg-secondary px-3 py-2 text-xs leading-6 text-text-muted">
              این پست هنوز توسط ادمین فعال نشده و فقط برای شما قابل مشاهده است.
            </p>
          ) : null}
        </aside>
      </div>

      <ExploreComments post={post} />
    </div>
  );
};

export default ExplorePostView;
