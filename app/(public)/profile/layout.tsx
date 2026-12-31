import type { Metadata } from "next";
import AsideProfile from "@/components/templates/profile/AsideProfile";
import ErrorState from "@/components/common/error-state/ErrorState";
import ThemeToggle from "@/components/common/theme/ThemeToggle";
import { cookies } from "next/headers";
import Link from "next/link";

export const metadata: Metadata = {
  title: "پروفایل من",
  description: "حساب کاربری و سفارش‌های آتر",
  robots: { index: false, follow: false },
};

export default async function ProfileLayout({
  children,
}: LayoutProps<"/profile">) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    return (
      <main className="min-h-screen bg-bg-secondary py-8 text-text-primary sm:py-10" dir="rtl">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <ErrorState
            title="ورود لازم است"
            message="برای مشاهده پروفایل و سفارش‌ها ابتدا وارد حساب کاربری شوید."
          />
          <div className="mt-6 text-center">
            <Link
              href="/auth"
              className="inline-flex rounded-xl border border-primary px-5 py-3 text-sm text-primary"
            >
              ورود | ثبت‌نام
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-bg-secondary py-8 text-text-primary sm:py-10" dir="rtl">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mb-8 flex items-start justify-between gap-4">
          <div>
            <p className="mb-2 text-sm text-text-muted">حساب کاربری</p>
            <h1 className="text-3xl font-bold text-text-primary md:text-4xl">
              پروفایل من
            </h1>
          </div>
          <ThemeToggle />
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[280px_1fr]">
          <AsideProfile />
          <section>{children}</section>
        </div>
      </div>
    </main>
  );
}
