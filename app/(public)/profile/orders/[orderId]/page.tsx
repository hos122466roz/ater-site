import ErrorState from "@/components/common/error-state/ErrorState";
import OrderDetails from "@/components/templates/profile/orders/OrderDetails";
import { Api } from "@/config/api";
import { axiosServer } from "@/lib/axios-server";
import React from "react";

type PageProps = {
  params: Promise<{
    orderId: string;
  }>;
};

const Page = async ({ params }: PageProps) => {
  const { orderId } = await params;
  const axios = await axiosServer();

  try {
    const { data } = await axios.get(Api.order.get(orderId));

    if (!data?.order) {
      return (
        <ErrorState
          title="سفارش پیدا نشد"
          message="اطلاعات این سفارش دریافت نشد."
        />
      );
    }

    return <OrderDetails order={data.order} />;
  } catch (error) {
    console.error("Error fetching order:", error);

    return (
      <ErrorState
        title="خطا در دریافت سفارش"
        message="اطلاعات این سفارش دریافت نشد. لطفاً دوباره تلاش کنید."
      />
    );
  }
};

export default Page;
