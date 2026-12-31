"use client";

import { ExplorePost } from "@/types/explore";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

const ExploreMedia = ({ post }: { post: ExplorePost }) => {
  const [index, setIndex] = useState(0);
  const current = post.media[index] ?? post.cover;
  const hasSlides = post.type === "image" && post.media.length > 1;
  const accentDot = post.id % 2 === 1 ? "bg-accent-rose" : "bg-accent-teal";
  const poster =
    post.cover && post.cover !== post.media[0] ? post.cover : undefined;

  return (
    <div className="overflow-hidden rounded-24 border border-primary/15 bg-black">
      <div className="relative flex min-h-[52vh] items-center justify-center md:min-h-[68vh]">
        {post.type === "video" ? (
          <video
            key={current}
            src={current}
            poster={poster}
            controls
            playsInline
            className="max-h-[68vh] w-full object-contain"
          />
        ) : (
          <img
            src={current}
            alt={post.title}
            className="max-h-[68vh] w-full object-contain"
          />
        )}

        {hasSlides ? (
          <>
            <button
              type="button"
              aria-label="عکس بعدی"
              onClick={() =>
                setIndex((value) => (value + 1) % post.media.length)
              }
              className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              aria-label="عکس قبلی"
              onClick={() =>
                setIndex(
                  (value) => (value - 1 + post.media.length) % post.media.length,
                )
              }
              className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white"
            >
              <ChevronRight size={20} />
            </button>
            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
              {post.media.map((item, mediaIndex) => (
                <button
                  key={item + mediaIndex}
                  type="button"
                  aria-label={`عکس ${mediaIndex + 1}`}
                  onClick={() => setIndex(mediaIndex)}
                  className={`h-1.5 rounded-full transition ${
                    mediaIndex === index ? `w-5 ${accentDot}` : "w-1.5 bg-white/50"
                  }`}
                />
              ))}
            </div>
          </>
        ) : null}
      </div>

      {hasSlides ? (
        <div className="flex gap-2 overflow-x-auto bg-bg-card p-3">
          {post.media.map((item, mediaIndex) => (
            <button
              key={item + mediaIndex}
              type="button"
              onClick={() => setIndex(mediaIndex)}
              className={`h-16 w-16 shrink-0 overflow-hidden rounded-12 border ${
                mediaIndex === index
                  ? "border-primary"
                  : "border-transparent opacity-70"
              }`}
            >
              <img src={item} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
};

export default ExploreMedia;
