"use client";

import { useAuthStore } from "@/store/useAuthStore";
import { clearSession } from "@/lib/auth-session";
import {
  ChevronDown,
  Heart,
  LogIn,
  LogOut,
  Package,
  User,
  UserCircle,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const AutBtn = () => {
  const { user } = useAuthStore(),
    [open, setOpen] = useState(false),
    dropdownRef = useRef<HTMLDivElement>(null);

  // بستن Dropdown با کلیک بیرون
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  if (!user) {
    return (
      <Link
        href="/auth"
        className="flex items-center justify-center gap-x-2 rounded-12 border border-primary px-2.5 py-2 text-sm sm:px-4"
      >
        <span className="hidden sm:inline">ورود | ثبت‌نام</span>
        <LogIn size={18} />
      </Link>
    );
  }

  return (
    <div ref={dropdownRef} className="relative">
      {/* User Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex gap-x-1 cursor-pointer h-11 w-11 items-center justify-center rounded-full  transition "
      >
        <User size={22} />
        <ChevronDown />
      </button>

      {/* Dropdown */}
      {open && (
        <div className="absolute   rounded-12 left-0 top-full z-50 mt-3 w-60 overflow-hidden rounded-16 border border-secondary/30 bg-bg-primary p-2 shadow-lg">
          {/* User Info */}
          <div className="mb-2 flex items-center gap-3 border-b border-bg-primary px-3 py-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
              <UserCircle size={25} />
            </div>

            <div className="min-w-0">
              <p className="text-sm font-semibold">حساب کاربری</p>

              <p className="mt-1 truncate text-xs text-gray-500">
                {user.phone}
              </p>
            </div>
          </div>

          {/* Profile */}

          {/* <Link
            href="/profile"
            onClick={() => setOpen(false)}
            className="flex  rounded-12  items-center gap-3 rounded-10 px-3 py-3 text-sm transition hover:bg-gray-50/10"
          >
            <UserCircle size={19} />
            <span>پروفایل من</span>
          </Link> */}
          {/* Orders */}
          <Link
            href="/profile/orders"
            onClick={() => setOpen(false)}
            className="flex  rounded-12 items-center gap-3 rounded-10 px-3 py-3 text-sm transition hover:bg-gray-50/10"
          >
            <Package size={19} />
            <span>سفارشات من</span>
          </Link>

          {/* Favorites
          <Link
            href="/favorites"
            onClick={() => setOpen(false)}
            className="flex rounded-12  items-center gap-3 rounded-10 px-3 py-3 text-sm transition hover:bg-gray-50/10"
          >
            <Heart size={19} />
            <span>لیست علاقه‌مندی‌ها</span>
          </Link> */}

          {/* Logout */}
          <button
            type="button"
            onClick={() => {
              clearSession();
              setOpen(false);
            }}
            className="mt-1  rounded-12 flex w-full items-center gap-3 rounded-10 px-3 py-3 text-sm text-red-500 transition hover:bg-red-50"
          >
            <LogOut size={19} />
            <span>خروج از حساب</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default AutBtn;
