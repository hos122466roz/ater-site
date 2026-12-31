import { exploreHref } from "@/lib/explore";
import { ExplorePost } from "@/types/explore";
import { Images, MessageCircle, Play } from "lucide-react";
import Link from "next/link";

const formatDate = (value: string) =>
  new Intl.DateTimeFormat("fa-IR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(value));

const initials = (name: string) => name.trim().slice(0, 1);

const videoPoster = (post: ExplorePost) =>
  post.cover && post.cover !== post.media[0] ? post.cover : undefined;

const ExploreCard = ({
  post,
  index,
}: {
  post: ExplorePost;
  index: number;
}) => {
  const isRose = index % 2 === 0;
  const accent = isRose ? "bg-accent-rose" : "bg-accent-teal";
  const accentSoft = isRose
    ? "bg-accent-rose/12 text-accent-rose"
    : "bg-accent-teal/12 text-accent-teal";
  const accentLine = isRose ? "bg-accent-rose/70" : "bg-accent-teal/70";
  const accentHover = isRose
    ? "hover:border-accent-rose/40"
    : "hover:border-accent-teal/40";
  const count = post.commentCount ?? 0;

  return (
    <Link
      href={exploreHref(post)}
      className={`group overflow-hidden rounded-24 border border-primary/15 bg-bg-card text-right shadow-[0_10px_30px_rgba(0,0,0,0.18)] transition hover:-translate-y-0.5 ${accentHover}`}
    >
      <div className="flex items-center justify-between gap-3 px-4 py-3">
        <div className="flex min-w-0 items-center gap-3">
          <span
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm text-white ${accent}`}
          >
            {initials(post.author || "ک")}
          </span>
          <div className="min-w-0">
            <p className="truncate font-dana-demibold text-sm text-text-primary">
              {post.author}
            </p>
            <p className="mt-0.5 text-xs text-text-muted">
              {formatDate(post.createdAt)}
            </p>
          </div>
        </div>

        <span
          className={`flex h-8 w-8 items-center justify-center rounded-full ${accentSoft}`}
        >
          {post.type === "video" ? <Play size={14} /> : <Images size={14} />}
        </span>
      </div>

      <div className="relative aspect-[4/5] overflow-hidden bg-bg-secondary">
        {post.type === "video" ? (
          <video
            src={post.media[0]}
            poster={videoPoster(post)}
            muted
            playsInline
            preload="metadata"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <img
            src={post.cover || post.media[0]}
            alt={post.title}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        )}

        {post.type === "video" ? (
          <span className="absolute inset-0 flex items-center justify-center bg-black/20">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-black/55 text-white">
              <Play size={20} />
            </span>
          </span>
        ) : null}

        {post.type === "image" && post.media.length > 1 ? (
          <span className="absolute left-3 top-3 rounded-full bg-black/55 px-2 py-0.5 text-[11px] text-white">
            {post.media.length} عکس
          </span>
        ) : null}
      </div>

      <div className={`h-0.5 w-full ${accentLine}`} />

      <div className="space-y-2 px-4 py-4">
        <h2 className="font-morabba-medium text-lg text-secondary">
          {post.title}
        </h2>
        <p className="line-clamp-2 text-sm leading-7 text-text-muted">
          {post.caption}
        </p>
        <p className="flex items-center gap-1.5 pt-1 text-xs text-text-muted">
          <MessageCircle size={13} />
          {count ? `${count} کامنت` : "بدون کامنت"}
          <span>· {post.commentsOpen ? "کامنت باز" : "کامنت بسته"}</span>
        </p>
      </div>
    </Link>
  );
};

export default ExploreCard;
