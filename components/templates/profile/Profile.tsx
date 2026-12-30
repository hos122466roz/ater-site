"use client";

import {
  User,
  Package,
  Heart,
  MapPin,
  Lock,
  LogOut,
  ChevronLeft,
  ShoppingBag,
  Clock3,
  CheckCircle2,
  Truck,
} from "lucide-react";
import { useState } from "react";
import SectionHeader from "./SectionHeader";

const menuItems = [
  {
    id: "profile",
    title: "اطلاعات حساب",
    icon: User,
  },
  {
    id: "orders",
    title: "سفارش‌های من",
    icon: Package,
  },
  {
    id: "favorites",
    title: "علاقه‌مندی‌ها",
    icon: Heart,
  },
  {
    id: "addresses",
    title: "آدرس‌های من",
    icon: MapPin,
  },
  {
    id: "security",
    title: "امنیت حساب",
    icon: Lock,
  },
];

export default function Profile() {
  const [activeTab, setActiveTab] = useState("profile");

  return (
    <main className="min-h-screen bg-bg-secondary py-10  text-text-primary" dir="rtl">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        {/* Header */}
        <div className="mb-8">
          <p className="mb-2 text-sm text-text-muted">حساب کاربری</p>

          <h1 className="text-3xl font-bold text-text-primary md:text-4xl">
            پروفایل من
          </h1>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[280px_1fr]">
          {/* Sidebar */}
          <aside className="h-fit rounded-3xl border border-primary/25 bg-bg-card p-4 shadow-none">
            {/* User */}
            <div className="mb-4 flex items-center gap-3 rounded-2xl bg-bg-secondary p-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-text-primary">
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
                const active = activeTab === item.id;

                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`flex w-full items-center justify-between rounded-2xl px-4 py-3.5 text-sm transition ${
                      active
                        ? "bg-primary font-semibold text-text-primary"
                        : "text-text-muted hover:bg-bg-surface hover:text-text-primary"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon size={19} />
                      <span>{item.title}</span>
                    </div>

                    <ChevronLeft size={16} />
                  </button>
                );
              })}
            </nav>

            <div className="my-4 h-px bg-primary/20" />

            <button className="flex w-full items-center gap-3 rounded-2xl px-4 py-3.5 text-sm text-red-400 transition hover:bg-red-950/30">
              <LogOut size={19} />
              خروج از حساب
            </button>
          </aside>

          {/* Content */}
          <section>
            {activeTab === "profile" && <ProfileInfo />}

            {/* {activeTab === "orders" && <Orders />} */}

            {activeTab === "favorites" && <Favorites />}

            {activeTab === "addresses" && <Addresses />}

            {activeTab === "security" && <Security />}
          </section>
        </div>
      </div>
    </main>
  );
}

/* ================================================= */
/* Profile */
/* ================================================= */

function ProfileInfo() {
  return (
    <div className="space-y-6">
      <SectionHeader
        title="اطلاعات حساب"
        description="اطلاعات شخصی خود را مدیریت کنید."
      />

      <div className="rounded-3xl border border-primary/25 bg-bg-card p-5 shadow-none md:p-7">
        {/* Avatar */}
        <div className="mb-8 flex items-center gap-4">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary text-text-primary">
            <User size={32} />
          </div>

          <div>
            <h3 className="font-bold text-text-primary">اطلاعات شخصی</h3>

            <p className="mt-1 text-sm text-text-muted">
              اطلاعات حساب خود را ویرایش کنید.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <Input label="نام" value="علی" />

          <Input label="نام خانوادگی" value="رضایی" />

          <Input label="شماره موبایل" value="09123456789" />

          <Input label="ایمیل" value="example@email.com" />
        </div>

        <div className="mt-6 flex justify-end">
          <button className="rounded-xl bg-primary px-6 py-3 text-sm font-medium text-text-primary transition hover:opacity-90">
            ذخیره تغییرات
          </button>
        </div>
      </div>
    </div>
  );
}

/* ================================================= */
/* Orders */
/* ================================================= */

/* ================================================= */
/* Favorites */
/* ================================================= */

function Favorites() {
  return (
    <div className="space-y-6">
      <SectionHeader
        title="علاقه‌مندی‌ها"
        description="محصولات مورد علاقه خود را مشاهده کنید."
      />

      <div className="rounded-3xl border border-primary/25 bg-bg-card p-10 text-center shadow-none">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-bg-surface text-primary">
          <Heart size={26} />
        </div>

        <h3 className="font-bold text-text-primary">
          هنوز محصولی اضافه نکرده‌اید
        </h3>

        <p className="mt-2 text-sm text-text-muted">
          محصولات مورد علاقه خود را اینجا ذخیره کنید.
        </p>

        <button className="mt-6 rounded-xl bg-primary px-6 py-3 text-sm text-text-primary transition hover:opacity-90">
          مشاهده محصولات
        </button>
      </div>
    </div>
  );
}

/* ================================================= */
/* Addresses */
/* ================================================= */

function Addresses() {
  return (
    <div className="space-y-6">
      <SectionHeader
        title="آدرس‌های من"
        description="آدرس‌های ارسال خود را مدیریت کنید."
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <AddressCard
          title="آدرس منزل"
          address="تهران، خیابان ولیعصر، کوچه ...، پلاک ۱۲"
          phone="09123456789"
        />

        <button className="flex min-h-[200px] flex-col items-center justify-center rounded-3xl border-2 border-dashed border-primary/30 bg-bg-card text-text-muted transition hover:border-primary hover:text-primary">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-bg-surface text-2xl">
            +
          </div>

          <span className="font-medium">افزودن آدرس جدید</span>
        </button>
      </div>
    </div>
  );
}

/* ================================================= */
/* Security */
/* ================================================= */

function Security() {
  return (
    <div className="space-y-6">
      <SectionHeader
        title="امنیت حساب"
        description="رمز عبور و امنیت حساب خود را مدیریت کنید."
      />

      <div className="rounded-3xl border border-primary/25 bg-bg-card p-5 shadow-none md:p-7">
        <h3 className="mb-6 font-bold text-text-primary">تغییر رمز عبور</h3>

        <div className="space-y-5">
          <Input
            label="رمز عبور فعلی"
            type="password"
            placeholder="رمز عبور فعلی"
          />

          <Input
            label="رمز عبور جدید"
            type="password"
            placeholder="رمز عبور جدید"
          />

          <Input
            label="تکرار رمز عبور جدید"
            type="password"
            placeholder="تکرار رمز عبور جدید"
          />
        </div>

        <div className="mt-6 flex justify-end">
          <button className="rounded-xl bg-primary px-6 py-3 text-sm font-medium text-text-primary transition hover:opacity-90">
            تغییر رمز عبور
          </button>
        </div>
      </div>
    </div>
  );
}

/* ================================================= */
/* Components */
/* ================================================= */

function Input({
  label,
  value,
  type = "text",
  placeholder,
}: {
  label: string;
  value?: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-text-primary">
        {label}
      </label>

      <input
        type={type}
        defaultValue={value}
        placeholder={placeholder}
        className="w-full rounded-xl border border-primary/30 bg-bg-secondary px-4 py-3 text-sm text-text-primary outline-none transition placeholder:text-text-muted focus:border-primary focus:ring-1 focus:ring-primary"
      />
    </div>
  );
}

function OrderCard({
  id,
  date,
  price,
  status,
  statusType,
}: {
  id: string;
  date: string;
  price: string;
  status: string;
  statusType: "success" | "shipping" | "pending";
}) {
  const statusClass = {
    success: "bg-green-950/40 text-green-400 border-green-900/50",
    shipping: "bg-blue-950/40 text-blue-400 border-blue-900/50",
    pending: "bg-yellow-950/40 text-yellow-400 border-yellow-900/50",
  };

  return (
    <div className="rounded-3xl border border-primary/25 bg-bg-card p-5 shadow-none transition hover:border-primary">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-bg-surface text-primary">
            <Package size={21} />
          </div>

          <div>
            <p className="font-bold text-text-primary">سفارش {id}</p>

            <p className="mt-1 text-xs text-text-muted">{date}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span
            className={`rounded-full border px-3 py-1.5 text-xs font-medium ${statusClass[statusType]}`}
          >
            {status}
          </span>

          <span className="text-sm font-bold text-text-primary">{price}</span>

          <button className="rounded-xl border border-primary/30 px-4 py-2 text-xs text-text-muted transition hover:bg-bg-surface hover:text-text-primary">
            جزئیات
          </button>
        </div>
      </div>
    </div>
  );
}

function AddressCard({
  title,
  address,
  phone,
}: {
  title: string;
  address: string;
  phone: string;
}) {
  return (
    <div className="rounded-3xl border border-primary/25 bg-bg-card p-5 shadow-none transition hover:border-primary">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-bg-surface text-primary">
            <MapPin size={18} />
          </div>

          <h3 className="font-bold text-text-primary">{title}</h3>
        </div>

        <span className="rounded-full bg-bg-surface px-3 py-1 text-xs text-primary">
          پیش‌فرض
        </span>
      </div>

      <p className="text-sm leading-7 text-text-muted">{address}</p>

      <p className="mt-2 text-sm text-text-muted">{phone}</p>

      <div className="mt-5 flex gap-2">
        <button className="rounded-xl border border-primary/30 px-4 py-2 text-xs text-text-muted transition hover:bg-bg-surface hover:text-text-primary">
          ویرایش
        </button>

        <button className="rounded-xl border border-red-900/40 px-4 py-2 text-xs text-red-400 transition hover:bg-red-950/30">
          حذف
        </button>
      </div>
    </div>
  );
}
