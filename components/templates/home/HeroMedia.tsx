"use client";

import { useEffect, useRef, useState } from "react";

const POSTER = "/images/hero/ChatGPT Image Aug 9, 2026, 09_39_34 AM.png";
const DESKTOP_VIDEO = "/images/hero/1.mp4";
const MOBILE_VIDEO = "/images/hero/mobile.mp4";
const FADE_MS = 1000;

const mediaClass =
  "absolute inset-0 h-full w-full object-cover object-center md:object-[22%_center] lg:object-center";

const HeroMedia = () => {
  const [src, setSrc] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const firstRef = useRef<HTMLVideoElement>(null);
  const secondRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 767px)");

    const choose = () => {
      setFailed(false);
      setSrc(mobileQuery.matches ? MOBILE_VIDEO : DESKTOP_VIDEO);
    };

    choose();
    mobileQuery.addEventListener("change", choose);
    return () => mobileQuery.removeEventListener("change", choose);
  }, []);

  useEffect(() => {
    const first = firstRef.current;
    const second = secondRef.current;

    if (!src || failed || !first || !second) return;

    let active = first;
    let idle = second;
    let fading = false;
    let frame = 0;
    let fadeTimer = 0;

    const play = (video: HTMLVideoElement) => {
      const attempt = video.play();
      if (attempt) {
        attempt.catch(() => undefined);
      }
    };

    const resetLayer = (video: HTMLVideoElement, visible: boolean) => {
      video.style.opacity = visible ? "1" : "0";
      video.style.zIndex = visible ? "2" : "1";
    };

    resetLayer(first, true);
    resetLayer(second, false);
    first.currentTime = 0;
    second.currentTime = 0;
    play(first);

    const tick = () => {
      const duration = active.duration;

      if (
        !fading &&
        Number.isFinite(duration) &&
        duration > FADE_MS / 1000 &&
        duration - active.currentTime <= FADE_MS / 1000
      ) {
        fading = true;
        idle.currentTime = 0;
        resetLayer(idle, true);
        idle.style.zIndex = "1";
        active.style.zIndex = "2";
        play(idle);

        active.style.transition = `opacity ${FADE_MS}ms linear`;
        active.style.opacity = "0";

        fadeTimer = window.setTimeout(() => {
          active.pause();
          active.currentTime = 0;
          active.style.transition = "none";
          resetLayer(active, false);

          const previous = active;
          active = idle;
          idle = previous;
          resetLayer(active, true);
          fading = false;
        }, FADE_MS);
      }

      frame = window.requestAnimationFrame(tick);
    };

    frame = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(fadeTimer);
      first.pause();
      second.pause();
    };
  }, [src, failed]);

  if (!src || failed) {
    return (
      <img
        src={POSTER}
        alt=""
        className={mediaClass}
      />
    );
  }

  return (
    <>
      <video
        key={`${src}-a`}
        ref={firstRef}
        muted
        playsInline
        poster={POSTER}
        preload="auto"
        className={mediaClass}
        style={{ opacity: 1, zIndex: 2 }}
        onError={() => setFailed(true)}
      >
        <source src={src} type="video/mp4" />
      </video>
      <video
        key={`${src}-b`}
        ref={secondRef}
        muted
        playsInline
        preload="auto"
        className={mediaClass}
        style={{ opacity: 0, zIndex: 1 }}
        onError={() => setFailed(true)}
      >
        <source src={src} type="video/mp4" />
      </video>
    </>
  );
};

export default HeroMedia;
