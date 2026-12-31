"use client";

import { Api } from "@/config/api";
import { axiosClient } from "@/lib/axios-client.ts";
import { useAuthStore } from "@/store/useAuthStore";
import { ExploreComment, ExplorePost } from "@/types/explore";
import { formatPersianDate } from "@/utils/formatPersianDate";
import Cookies from "js-cookie";
import Link from "next/link";
import { FormEvent, useEffect, useMemo, useState } from "react";
import Spinner from "@/components/common/spinner/Spinner";

const initials = (name: string) => name.trim().slice(0, 1);

const currentUserId = (user: { id?: unknown; _id?: unknown } | null) => {
  const value = user?.id ?? user?._id;
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
};

const ExploreComments = ({ post }: { post: ExplorePost }) => {
  const user = useAuthStore((state) => state.user);
  const [comments, setComments] = useState<ExploreComment[]>([]);
  const [commentsOpen, setCommentsOpen] = useState(post.commentsOpen);
  const [content, setContent] = useState("");
  const [replyTo, setReplyTo] = useState<number | null>(null);
  const [replyContent, setReplyContent] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const isRose = post.id % 2 === 1;
  const accent = isRose ? "bg-accent-rose" : "bg-accent-teal";
  const accentSoft = isRose
    ? "bg-accent-rose/12 text-accent-rose"
    : "bg-accent-teal/12 text-accent-teal";
  const isOwner = currentUserId(user) === Number(post.user?.id);

  const roots = useMemo(
    () => comments.filter((comment) => comment.parentId === null),
    [comments],
  );

  const repliesOf = (id: number) =>
    comments.filter((comment) => comment.parentId === id);

  const loadComments = async () => {
    try {
      setLoading(true);
      const { data } = await axiosClient.get(Api.gallery.comments(post.id));
      setComments(data.comments || []);
      if (typeof data.commentsOpen === "boolean") {
        setCommentsOpen(data.commentsOpen);
      }
    } catch {
      setComments([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setLoggedIn(Boolean(Cookies.get("token") || user));
    loadComments();
  }, [post.id, user]);

  const addComment = async (event: FormEvent) => {
    event.preventDefault();
    const text = content.trim();
    if (!text || !commentsOpen) return;

    try {
      setSending(true);
      const { data } = await axiosClient.post(Api.gallery.comments(post.id), {
        content: text,
      });
      if (data.comment) {
        setComments((current) => [...current, data.comment]);
      } else {
        await loadComments();
      }
      setContent("");
    } finally {
      setSending(false);
    }
  };

  const addReply = async (event: FormEvent, parentId: number) => {
    event.preventDefault();
    const text = replyContent.trim();
    if (!text || !commentsOpen) return;

    try {
      setSending(true);
      const { data } = await axiosClient.post(Api.gallery.comments(post.id), {
        content: text,
        parentId,
      });
      if (data.comment) {
        setComments((current) => [...current, data.comment]);
      } else {
        await loadComments();
      }
      setReplyContent("");
      setReplyTo(null);
    } finally {
      setSending(false);
    }
  };

  return (
    <section
      className="mt-10 border-t border-primary/20 pt-8"
      aria-labelledby="explore-comments"
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h2
          id="explore-comments"
          className="font-morabba-medium text-2xl text-secondary"
        >
          کامنت‌ها
        </h2>
        <span className={`rounded-full px-3 py-1 text-xs ${accentSoft}`}>
          {commentsOpen ? "کامنت‌ها باز است" : "کامنت‌ها بسته است"}
        </span>
      </div>

      {post.isActive === false ? (
        <p className="mb-8 rounded-12 border border-primary/15 bg-bg-card px-4 py-3 text-sm leading-7 text-text-muted">
          تا قبل از فعال شدن پست نمی‌توان کامنت گذاشت.
        </p>
      ) : commentsOpen ? (
        loggedIn ? (
          <form onSubmit={addComment} className="mb-8 space-y-3">
            <label className="sr-only" htmlFor="explore-comment">
              متن کامنت
            </label>
            <textarea
              id="explore-comment"
              value={content}
              onChange={(event) => setContent(event.target.value)}
              maxLength={1000}
              rows={3}
              placeholder="کامنت خود را بنویسید"
              className="w-full rounded-12 border border-primary/25 bg-bg-card px-4 py-3 text-sm leading-7 text-text-primary outline-none focus:border-primary"
            />
            <button
              type="submit"
              disabled={sending || !content.trim()}
              className="rounded-12 bg-primary px-5 py-2.5 text-sm text-bg-primary disabled:opacity-50"
            >
              {sending ? "در حال ارسال..." : "ارسال کامنت"}
            </button>
          </form>
        ) : (
          <p className="mb-8 text-sm leading-7 text-text-muted">
            برای ثبت کامنت{" "}
            <Link href="/auth" className="text-primary">
              وارد حساب
            </Link>{" "}
            شوید.
          </p>
        )
      ) : (
        <p className="mb-8 rounded-12 border border-primary/15 bg-bg-card px-4 py-3 text-sm leading-7 text-text-muted">
          نویسنده این پست کامنت‌ها را بسته است. می‌توانید کامنت‌های قبلی را ببینید.
        </p>
      )}

      <div className="space-y-4">
        {loading ? (
          <div className="flex flex-col items-center gap-3 py-4">
            <Spinner size={32} />
            <p className="text-sm text-text-muted">در حال دریافت کامنت‌ها...</p>
          </div>
        ) : null}
        {!loading && roots.length === 0 ? (
          <p className="text-sm text-text-muted">هنوز کامنتی ثبت نشده است.</p>
        ) : null}

        {roots.map((comment) => (
          <article
            key={comment.id}
            className="rounded-24 border border-primary/15 bg-bg-card p-4"
          >
            <header className="mb-2 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-full text-xs text-white ${
                    comment.fromAuthor ? accent : "bg-bg-surface text-secondary"
                  }`}
                >
                  {initials(comment.author || "ک")}
                </span>
                <div>
                  <p className="text-sm text-secondary">{comment.author}</p>
                  <time
                    dateTime={comment.createdAt}
                    className="text-xs text-text-muted"
                  >
                    {formatPersianDate(comment.createdAt)}
                  </time>
                </div>
              </div>
              {comment.fromAuthor ? (
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] ${accentSoft}`}
                >
                  نویسنده
                </span>
              ) : null}
            </header>

            <p className="text-sm leading-7 text-text-primary">
              {comment.content}
            </p>
            {comment.isActive === false ? (
              <p className="mt-2 text-xs text-text-muted">
                این کامنت پس از تایید ادمین نمایش داده می‌شود.
              </p>
            ) : null}

            {post.isActive !== false &&
            commentsOpen &&
            loggedIn &&
            isOwner &&
            comment.isActive !== false ? (
              <button
                type="button"
                onClick={() => {
                  setReplyTo(comment.id);
                  setReplyContent("");
                }}
                className="mt-3 text-xs text-primary"
              >
                پاسخ نویسنده
              </button>
            ) : null}

            {repliesOf(comment.id).length ? (
              <div className="mt-4 space-y-3 border-r border-primary/15 pr-4">
                {repliesOf(comment.id).map((reply) => (
                  <div
                    key={reply.id}
                    className="rounded-12 bg-bg-surface/70 p-3"
                  >
                    <div className="mb-1 flex items-center justify-between gap-3">
                      <p className="text-sm text-secondary">
                        {reply.author}
                        {reply.fromAuthor ? (
                          <span className="mr-2 text-[11px] text-text-muted">
                            نویسنده پست
                          </span>
                        ) : null}
                      </p>
                      <time
                        dateTime={reply.createdAt}
                        className="text-xs text-text-muted"
                      >
                        {formatPersianDate(reply.createdAt)}
                      </time>
                    </div>
                    <p className="text-sm leading-7 text-text-primary">
                      {reply.content}
                    </p>
                    {reply.isActive === false ? (
                      <p className="mt-2 text-xs text-text-muted">
                        این پاسخ پس از تایید ادمین نمایش داده می‌شود.
                      </p>
                    ) : null}
                  </div>
                ))}
              </div>
            ) : null}

            {replyTo === comment.id &&
            post.isActive !== false &&
            commentsOpen &&
            isOwner ? (
              <form
                onSubmit={(event) => addReply(event, comment.id)}
                className="mt-4 space-y-3"
              >
                <textarea
                  value={replyContent}
                  onChange={(event) => setReplyContent(event.target.value)}
                  rows={2}
                  maxLength={1000}
                  placeholder="پاسخ خود را بنویسید"
                  className="w-full rounded-12 border border-primary/25 bg-bg-secondary px-3 py-2 text-sm leading-7 text-text-primary outline-none focus:border-primary"
                />
                <div className="flex gap-2">
                  <button
                    type="submit"
                    disabled={sending || !replyContent.trim()}
                    className="rounded-12 bg-primary px-4 py-2 text-xs text-bg-primary disabled:opacity-50"
                  >
                    ارسال پاسخ
                  </button>
                  <button
                    type="button"
                    onClick={() => setReplyTo(null)}
                    className="rounded-12 border border-primary/25 px-4 py-2 text-xs text-secondary"
                  >
                    انصراف
                  </button>
                </div>
              </form>
            ) : null}
          </article>
        ))}
      </div>
    </section>
  );
};

export default ExploreComments;
