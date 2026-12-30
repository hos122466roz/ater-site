import React, { Suspense } from "react";
import Chechout from "@/components/templates/chechout/Chechout";

const Page = () => {
  return (
    <Suspense
      fallback={
        <div className="container !pt-28 text-primary sm:!pt-32">
          در حال بارگذاری سفارش...
        </div>
      }
    >
      <Chechout />
    </Suspense>
  );
};

export default Page;
