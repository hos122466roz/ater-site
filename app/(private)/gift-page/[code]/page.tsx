import Head from "@/components/common/head/Head";
import { Suspense } from "react";
import imageUrl from "@/public/images/head/ChatGPT Image ۲۳ مرداد ۱۴۰۵، ۱۷_۱۵_۰۶.png";
import SendGiftForm from "@/components/templates/gift-page/SendGiftForm";
import { pageMetadata } from "@/lib/seo";
import Spinner from "@/components/common/spinner/Spinner";

export const metadata = pageMetadata({
  title: "تکمیل هدیه",
  description: "تکمیل اطلاعات ارسال هدیه آتر با کد سفارش.",
  path: "/gift-page",
  index: false,
});

const Page = () => {
  return (
    <div>
      <Head
        image={imageUrl}
        dec="شما میتوانید پس از سفارش یک محصول با وارد کردن کد سفارش و اطلاعات مربوط به شخص دیگر، نمیه گمشده سفارش خودتون رو براشون بفرستید  "
        title="ارسال نمیه گمشده"
      />
      <Suspense
        fallback={
          <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-primary">
            <Spinner size={48} />
            در حال بارگذاری صفحه هدیه...
          </div>
        }
      >
        <SendGiftForm />
      </Suspense>
    </div>
  );
};

export default Page;
