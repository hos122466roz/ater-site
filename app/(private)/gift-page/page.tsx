import Head from "@/components/common/head/Head";
import GiftSteps from "@/components/templates/gift-page/GiftSteps";
import { pageMetadata } from "@/lib/seo";
import imageUrl from "@/public/images/head/gift-head.png";

export const metadata = pageMetadata({
  title: "ارسال هدیه",
  description:
    "ارسال هدیه عود آتر؛ رایحه‌ای ماندگار برای عزیزانتان با ثبت کد سفارش و مشخصات گیرنده.",
  path: "/gift-page",
  image: "/images/head/gift-head.png",
});

const Page = () => {
  return (
    <div>
      <Head
        image={imageUrl}
        title="در یاد عزیزانت بمون"
        dec="رایحه‌ای براشون هدیه بفرست که هر بار حسش می‌کنن، یاد تو بیفتن. فقط کد سفارش و مشخصات عزیزت رو وارد کن."
      />
      <GiftSteps />
    </div>
  );
};

export default Page;
