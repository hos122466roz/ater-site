import { Suspense } from "react";
import Chechout from "@/components/templates/chechout/Chechout";
import { pageMetadata } from "@/lib/seo";
import Spinner from "@/components/common/spinner/Spinner";

export const metadata = pageMetadata({
  title: "تسویه حساب",
  description: "تکمیل سفارش و پرداخت در فروشگاه آتر.",
  path: "/checkout",
  index: false,
});

const Page = () => {
  return (
    <Suspense
      fallback={
        <div className="container flex !pt-28 flex-col items-center gap-4 text-primary sm:!pt-32">
          <Spinner size={48} />
          در حال بارگذاری سفارش...
        </div>
      }
    >
      <Chechout />
    </Suspense>
  );
};

export default Page;
