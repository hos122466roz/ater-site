"use client";

import { Api } from "@/config/api";
import { axiosClient } from "@/lib/axios-client.ts";
import { BlogComment } from "@/types/blog";
import { formatPersianDate } from "@/utils/formatPersianDate";
import Cookies from "js-cookie";
import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";

const ArticleComments = ({ blogId }: { blogId: number }) => {
  const [comments, setComments] = useState<BlogComment[]>([]);
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);

  const loadComments = async () => {
    try {
      setLoading(true);
      const { data } = await axiosClient.get(Api.blog.comments(blogId), {
        params: { page: 1, limit: 20 },
      });
      setComments(data.comments || []);
    } catch {
      setComments([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setLoggedIn(Boolean(Cookies.get("token")));
    loadComments();
  }, [blogId]);

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!content.trim()) return;

    try {
      setSending(true);
      await axiosClient.post(Api.blog.comments(blogId), { content });
      setContent("");
      await loadComments();
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="mt-14 border-t border-primary/20 pt-10" aria-labelledby="comments-title">
      <h2 id="comments-title" className="font-morabba-medium text-2xl text-secondary">
        دیدگاه‌ها
      </h2>

      {loggedIn ? (
        <form onSubmit={onSubmit} className="mt-6 space-y-3">
          <label className="sr-only" htmlFor="comment">
            متن دیدگاه
          </label>
          <textarea
            id="comment"
            value={content}
            onChange={(event) => setContent(event.target.value)}
            maxLength={2000}
            rows={4}
            placeholder="دیدگاه خود را بنویسید"
            className="w-full rounded-2xl border border-primary/30 bg-bg-card p-4 text-sm leading-7 text-text-primary outline-none focus:border-primary"
          />
          <button
            type="submit"
            disabled={sending || !content.trim()}
            className="rounded-xl bg-primary px-5 py-3 text-sm text-bg-secondary disabled:opacity-50"
          >
            {sending ? "در حال ارسال..." : "ارسال دیدگاه"}
          </button>
        </form>
      ) : (
        <p className="mt-4 text-sm leading-7 text-text-muted">
          برای ثبت دیدگاه{" "}
          <Link href="/auth" className="text-primary">
            وارد حساب
          </Link>{" "}
          شوید.
        </p>
      )}

      <div className="mt-8 space-y-4">
        {loading ? <p className="text-sm text-text-muted">در حال دریافت دیدگاه‌ها...</p> : null}
        {!loading && comments.length === 0 ? (
          <p className="text-sm text-text-muted">هنوز دیدگاهی ثبت نشده است.</p>
        ) : null}
        {comments.map((comment) => (
          <article key={comment.id} className="rounded-2xl border border-primary/20 bg-bg-card p-4">
            <header className="mb-2 flex items-center justify-between gap-3 text-sm">
              <strong className="text-secondary">
                {comment.user?.name || "کاربر آتر"}
              </strong>
              <time dateTime={comment.createdAt} className="text-text-muted">
                {formatPersianDate(comment.createdAt)}
              </time>
            </header>
            <p className="text-sm leading-7 text-text-primary">{comment.content}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default ArticleComments;
