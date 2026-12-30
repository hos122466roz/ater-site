import Head from "@/components/common/head/Head";
import React, { Suspense } from "react";
import imageUrl from "@/public/images/head/ChatGPT Image ۲۳ مرداد ۱۴۰۵، ۱۷_۱۵_۰۶.png";
import SendGiftForm from "@/components/templates/gift-page/SendGiftForm";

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
          <div className="flex min-h-[60vh] items-center justify-center text-primary">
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
