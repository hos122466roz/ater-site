"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  QrCode,
  ClipboardPenLine,
  PackageCheck,
  UserRound,
  Gift,
  type LucideIcon,
} from "lucide-react";
import { ScanArt, FormArt, DoneArt, TrackArt } from "./GiftArt";

type Step = {
  icon: LucideIcon;
  motion: string; // حرکت مخصوص آیکون
  title: string;
  text: string;
  Art: () => React.JSX.Element;
};

const steps: Step[] = [
  {
    icon: QrCode,
    motion: "motion-safe:animate-[gift-pulse_1.8s_ease-in-out_infinite]",
    title: "کیوآر کد رو اسکن کن",
    text: "کد داخل بسته‌ی سفارشت رو با دوربین گوشی اسکن کن تا مستقیم وارد صفحه‌ی فرم هدیه بشی.",
    Art: ScanArt,
  },
  {
    icon: ClipboardPenLine,
    motion: "motion-safe:animate-[gift-write_1.8s_ease-in-out_infinite]",
    title: "فرم گیرنده رو پر کن",
    text: "اسم، شماره تماس و آدرس کسی که می‌خوای براش هدیه بفرستی وارد کن، همراه با اسم و شماره‌ی خودت.",
    Art: FormArt,
  },
  {
    icon: PackageCheck,
    motion: "motion-safe:animate-[gift-bounce_1.8s_ease-in-out_infinite]",
    title: "درخواستت ثبت می‌شه",
    text: "بعد از ثبت موفق اطلاعات، درخواست ارسال هدیه برای ما فرستاده می‌شه.",
    Art: DoneArt,
  },
  {
    icon: UserRound,
    motion: "motion-safe:animate-[gift-nod_1.8s_ease-in-out_infinite]",
    title: "از پروفایل پیگیری کن",
    text: "وارد پروفایلت شو و ببین هدیه‌ات الان توی کدوم مرحله‌ست.",
    Art: TrackArt,
  },
];

// هر ردیف ۱۰۰ واحد ارتفاع داره و گره‌ها دقیقاً وسط ردیف‌ها هستن
const DESKTOP_PATH =
  "M50 0 L50 50 C90 80 90 120 50 150 C10 180 10 220 50 250 C90 280 90 320 50 350 L50 400";
const MOBILE_PATH =
  "M50 0 L50 50 C95 80 95 120 50 150 C5 180 5 220 50 250 C95 280 95 320 50 350 L50 400";

type TrailProps = {
  d: string;
  progress: number;
  className?: string;
};

function Trail({ d, progress, className = "" }: TrailProps) {
  const svg = (color: string, opacity: number) => (
    <svg
      viewBox="0 0 100 400"
      preserveAspectRatio="none"
      className="h-full w-full"
      fill="none"
    >
      <path
        d={d}
        stroke={color}
        strokeOpacity={opacity}
        strokeWidth="5"
        strokeDasharray="12 12"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );

  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-y-0 ${className}`}
    >
      <div className="absolute inset-0">{svg("var(--trail)", 0.4)}</div>
      {/* خط طلایی که با اسکرول جلو می‌ره */}
      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 0 ${(1 - progress) * 100}% 0)` }}
      >
        <div className="h-full drop-shadow-[0_0_8px_var(--trail)]">
          {svg("var(--trail)", 1)}
        </div>
      </div>
    </div>
  );
}

export default function GiftSteps() {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const value = (window.innerHeight * 0.7 - rect.top) / rect.height;
      setProgress(Math.min(1, Math.max(0, value)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section
      dir="rtl"
      className="overflow-hidden [--trail:#ffc857] [[data-theme=light]_&]:[--trail:#b45309] bg-bg-primary px-4 py-16 md:py-24"
    >
      <style>{`
        @keyframes gift-pulse { 50% { transform: scale(1.25); } }
        @keyframes gift-write { 25% { transform: rotate(-14deg); } 75% { transform: rotate(14deg); } }
        @keyframes gift-bounce { 40% { transform: translateY(-6px); } 60% { transform: translateY(1px); } }
        @keyframes gift-nod { 50% { transform: translateY(-3px) rotate(8deg); } }
        @keyframes art-scan { 50% { transform: translateY(58px); } }
        @keyframes art-float { 50% { transform: translateY(-8px); } }
      `}</style>
      <h2 className="text-center font-morabba-bold text-3xl text-secondary md:text-5xl">
        هدیه‌ات چطور می‌رسه؟
      </h2>
      <p className="mx-auto mt-4 max-w-md text-center font-dana leading-8 text-text-muted">
        چهار قدم تا رسیدن هدیه. صفحه رو پایین بکش و مسیر رو دنبال کن.
      </p>

      <div ref={ref} className="relative mx-auto mt-12 max-w-5xl">
        <Trail
          d={DESKTOP_PATH}
          progress={progress}
          className="inset-x-0 hidden md:block"
        />
        <Trail
          d={MOBILE_PATH}
          progress={progress}
          className="right-0 w-12 md:hidden"
        />

        <ol className="relative grid auto-rows-fr">
          {steps.map(({ icon: Icon, motion, title, text, Art }, i) => {
            const shown = progress >= i / steps.length;
            const active = progress >= (i + 0.5) / steps.length;
            const even = i % 2 === 0;
            const reveal = `transition duration-700 motion-reduce:transition-none ${
              shown
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0 motion-reduce:opacity-100"
            }`;

            return (
              <li
                key={title}
                className="relative flex min-h-[30rem] flex-col justify-center gap-5 py-8 pr-16 md:grid md:min-h-96 md:grid-cols-2 md:items-center md:gap-40 md:pr-0"
              >
                <span
                  className={`absolute right-6 top-1/2 flex size-12 -translate-y-1/2 translate-x-1/2 items-center justify-center rounded-full border-2 border-primary transition duration-500 md:right-1/2 md:size-16 ${
                    active
                      ? "scale-110 bg-linear-to-br from-[#ffe3a1] via-[#f0b943] to-[#c2710c] text-[#2a1a05] shadow-[0_0_36px_var(--trail)]"
                      : "bg-bg-primary text-primary"
                  }`}
                >
                  {/* موج دور آیکون فعال */}
                  {active && (
                    <span className="absolute inset-0 rounded-full border-2 border-[var(--trail)] motion-safe:animate-ping" />
                  )}
                  <Icon
                    className={`size-6 md:size-8 ${active ? motion : ""}`}
                    strokeWidth={2.25}
                  />
                </span>

                <div className={`${reveal} ${even ? "" : "md:order-2"}`}>
                  <span className="font-morabba-light text-lg text-primary">
                    قدم {(i + 1).toLocaleString("fa-IR")}
                  </span>
                  <h3 className="mt-1 font-morabba-bold text-2xl text-text-primary md:text-3xl">
                    {title}
                  </h3>
                  <p className="mt-3 font-dana leading-8 text-text-muted">
                    {text}
                  </p>
                </div>

                {/* قاب طاقی شکل برای عکس */}
                <div
                  className={`${reveal} relative mx-auto aspect-[4/5] w-44 overflow-hidden rounded-t-full rounded-b-3xl border border-border bg-bg-card md:w-60 ${
                    even ? "" : "md:order-1"
                  }`}
                >
                  <Art />
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      {/* <div className="mt-10 text-center">
        <Link
          href="/profile"
          className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-3 font-dana-demibold text-bg-primary transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        >
          <Gift className="size-5" />
          دیدن وضعیت هدیه در پروفایل
        </Link>
      </div> */}
    </section>
  );
}
