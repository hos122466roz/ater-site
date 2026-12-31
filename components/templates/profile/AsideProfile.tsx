"use client";
import { useAuthStore } from "@/store/useAuthStore";
import {
  ChevronLeft,
  Heart,
  MapPin,
  Package,
  User,
  Lock,
  LogOut,
  Gift,
  Images,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";
const menuItems = [
  {
    id: "profile",
    title: "اطلاعات حساب",
    link: "/profile/info",

    icon: User,
  },
  {
    id: "orders",
    title: "سفارش‌های من",
    link: "/profile/orders",
    icon: Package,
  },
  {
    id: "gifts",
    title: "سفارش‌های هدیه",
    link: "/profile/gifts",
    icon: Gift,
  },
  {
    id: "posts",
    title: "پست‌های من",
    link: "/profile/posts",
    icon: Images,
  },
  {
    id: "favorites",
    title: "علاقه‌مندی‌ها",
    link: "/profile/fivret",

    icon: Heart,
  },
  {
    id: "addresses",
    title: "آدرس‌های من",
    link: "/profile/address",

    icon: MapPin,
  },
  {
    id: "security",
    title: "امنیت حساب",
    link: "/profile/orde2rs",

    icon: Lock,
  },
];

const AsideProfile = () => {
  const pathname = usePathname(),
  {user}=useAuthStore()
  return (
    <aside className="h-fit rounded-3xl border border-primary/25 bg-bg-card p-3 shadow-none sm:p-4">
      {/* User */}
      <div className="mb-4 flex items-center gap-3 rounded-2xl bg-bg-secondary p-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-bg-secondary">
          <User size={22} />
        </div>

        <div>
          <p className="font-semibold text-text-primary">کاربر ATER</p>

          <span className="text-xs text-text-muted">حساب کاربری</span>
        </div>
      </div>

      {/* Menu */}
      <nav className="space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const active =
            pathname === item.link || pathname.startsWith(`${item.link}/`);
          return (
            <Link
              href={item.link}
              key={item.id}
              // onClick={() => setActiveTab(item.id)}
              className={`flex w-full items-center justify-between rounded-2xl px-4 py-3.5 text-sm transition ${
                active
                  ? "bg-primary font-semibold text-bg-secondary"
                  : "text-text-muted hover:bg-bg-surface hover:text-text-primary"
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon size={19} />
                <span>{item.title}</span>
              </div>

              <ChevronLeft size={16} />
            </Link>
          );
        })}
      </nav>

      <div className="my-4 h-px bg-primary/20" />

      <button className="flex w-full items-center gap-3 rounded-2xl px-4 py-3.5 text-sm text-red-400 transition hover:bg-red-950/30">
        <LogOut size={19} />
        خروج از حساب
      </button>
    </aside>
  );
};

export default AsideProfile;
