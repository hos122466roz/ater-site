"use client";

import { Api } from "@/config/api";
import { axiosClient } from "@/lib/axios-client.ts";
import { axiosFile } from "@/lib/axios-file";
import axios from "axios";
import { useAuthStore } from "@/store/useAuthStore";
import { ExploreUploadResponse } from "@/types/explore";
import Cookies from "js-cookie";
import { ImagePlus, Video, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";

type ExploreUploadModalProps = {
  onClose: () => void;
};

const ExploreUploadModal = ({ onClose }: ExploreUploadModalProps) => {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const [kind, setKind] = useState<"image" | "video">("image");
  const [author, setAuthor] = useState("");
  const [title, setTitle] = useState("");
  const [caption, setCaption] = useState("");
  const [commentsOpen, setCommentsOpen] = useState(true);
  const [files, setFiles] = useState<File[]>([]);
  const [notice, setNotice] = useState("");
  const [sending, setSending] = useState(false);
  const loggedIn = Boolean(user || Cookies.get("token"));

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!loggedIn) return;

    if (!title.trim() || !caption.trim()) {
      setNotice("عنوان و کپشن را وارد کنید.");
      return;
    }

    if (!files.length) {
      setNotice("حداقل یک فایل انتخاب کنید.");
      return;
    }

    if (kind === "image" && files.length > 10) {
      setNotice("حداکثر ۱۰ عکس برای هر پست مجاز است.");
      return;
    }

    try {
      setSending(true);
      setNotice("");

      const mediaIds: number[] = [];

      for (const file of files) {
        const form = new FormData();
        form.append("file", file);
        const { data } = await axiosFile.post<ExploreUploadResponse>(
          Api.gallery.upload,
          form,
        );
        if (!data.media?.id) {
          throw new Error("بارگذاری فایل ناموفق بود");
        }
        mediaIds.push(data.media.id);
      }

      await axiosClient.post(Api.gallery.create, {
        type: kind,
        title: title.trim(),
        caption: caption.trim(),
        displayName: author.trim() || undefined,
        commentsOpen,
        mediaIds,
        coverImageId: kind === "image" ? mediaIds[0] : undefined,
      });

      router.refresh();
      onClose();
    } catch (error) {
      const message = axios.isAxiosError(error)
        ? error.response?.data?.message || "ارسال پست انجام نشد."
        : error instanceof Error
          ? error.message
          : "ارسال پست انجام نشد.";
      setNotice(message);
    } finally {
      setSending(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="بارگذاری خاطره"
    >
      <form
        onSubmit={onSubmit}
        onClick={(event) => event.stopPropagation()}
        className="max-h-[100svh] w-full max-w-lg overflow-y-auto rounded-t-24 border border-primary/20 bg-bg-primary p-5 sm:max-h-[90vh] sm:rounded-24"
      >
        <div className="mb-5 flex items-center justify-between">
          <h2 className="font-morabba-bold text-2xl text-secondary">
            بارگذاری خاطره
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-primary/30 text-secondary"
          >
            <X size={16} />
          </button>
        </div>

        {!loggedIn ? (
          <p className="text-sm leading-7 text-text-muted">
            برای بارگذاری عکس یا ویدیو{" "}
            <Link href="/auth" className="text-primary">
              وارد حساب
            </Link>{" "}
            شوید.
          </p>
        ) : (
          <>
            <div className="mb-4 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setKind("image");
                  setFiles([]);
                  setNotice("");
                }}
                className={`flex items-center justify-center gap-2 rounded-12 border px-3 py-2.5 text-sm ${
                  kind === "image"
                    ? "border-accent-rose/50 bg-accent-rose/15 text-accent-rose"
                    : "border-primary/25 text-secondary"
                }`}
              >
                <ImagePlus size={16} />
                عکس
              </button>
              <button
                type="button"
                onClick={() => {
                  setKind("video");
                  setFiles([]);
                  setNotice("");
                }}
                className={`flex items-center justify-center gap-2 rounded-12 border px-3 py-2.5 text-sm ${
                  kind === "video"
                    ? "border-accent-teal/50 bg-accent-teal/15 text-accent-teal"
                    : "border-primary/25 text-secondary"
                }`}
              >
                <Video size={16} />
                ویدیو
              </button>
            </div>

            <label className="mb-4 block">
              <span className="mb-2 block text-sm text-secondary">نام نمایشی</span>
              <input
                value={author}
                onChange={(event) => setAuthor(event.target.value)}
                placeholder="مثلاً سارا محمدی"
                className="w-full rounded-12 border border-primary/25 bg-bg-secondary px-3 py-3 text-sm text-text-primary outline-none focus:border-primary"
              />
            </label>

            <label className="mb-4 block">
              <span className="mb-2 block text-sm text-secondary">عنوان</span>
              <input
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="مثلاً عود در خانه"
                className="w-full rounded-12 border border-primary/25 bg-bg-secondary px-3 py-3 text-sm text-text-primary outline-none focus:border-primary"
              />
            </label>

            <label
              className={`mb-4 flex min-h-36 cursor-pointer flex-col items-center justify-center gap-2 rounded-24 border border-dashed bg-bg-secondary px-4 text-center text-sm text-text-muted ${
                kind === "image"
                  ? "border-accent-rose/40"
                  : "border-accent-teal/40"
              }`}
            >
              {kind === "image" ? <ImagePlus size={22} /> : <Video size={22} />}
              <span>
                {kind === "image"
                  ? "عکس‌های رضایت یا عکس‌هایی که دوست دارید را انتخاب کنید"
                  : "ویدیو رضایت یا ویدیویی که خودتان ساختید را انتخاب کنید"}
              </span>
              <input
                type="file"
                accept={kind === "image" ? "image/*" : "video/*"}
                multiple={kind === "image"}
                className="hidden"
                onChange={(event) =>
                  setFiles(Array.from(event.target.files ?? []))
                }
              />
            </label>

            {files.length ? (
              <ul className="mb-4 space-y-1 text-xs text-text-muted">
                {files.map((file) => (
                  <li key={`${file.name}-${file.size}`}>{file.name}</li>
                ))}
              </ul>
            ) : null}

            <label className="mb-4 block">
              <span className="mb-2 block text-sm text-secondary">کپشن</span>
              <textarea
                value={caption}
                onChange={(event) => setCaption(event.target.value)}
                rows={4}
                placeholder="تجربه، حس رایحه یا توضیح کوتاه این بخش را بنویسید"
                className="w-full rounded-12 border border-primary/25 bg-bg-secondary px-3 py-3 text-sm text-text-primary outline-none focus:border-primary"
              />
            </label>

            <label className="mb-4 flex items-center justify-between gap-3 rounded-12 border border-primary/20 bg-bg-secondary px-3 py-3">
              <span className="text-sm text-secondary">کامنت‌ها باز باشد</span>
              <input
                type="checkbox"
                checked={commentsOpen}
                onChange={(event) => setCommentsOpen(event.target.checked)}
                className="h-4 w-4 accent-primary"
              />
            </label>

            {notice ? (
              <p className="mb-4 text-sm leading-7 text-primary">{notice}</p>
            ) : null}

            <button
              type="submit"
              disabled={sending}
              className="w-full rounded-12 bg-primary px-4 py-3 font-dana-demibold text-bg-primary disabled:opacity-50"
            >
              {sending ? "در حال ارسال..." : "ارسال برای نمایش"}
            </button>
          </>
        )}
      </form>
    </div>
  );
};

export default ExploreUploadModal;
