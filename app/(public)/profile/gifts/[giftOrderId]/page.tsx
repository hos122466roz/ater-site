import ErrorState from "@/components/common/error-state/ErrorState";
import GiftOrderDetails from "@/components/templates/profile/gifts/GiftOrderDetails";
import { Api } from "@/config/api";
import { axiosServer } from "@/lib/axios-server";

type PageProps = {
  params: Promise<{
    giftOrderId: string;
  }>;
};

const Page = async ({ params }: PageProps) => {
  const { giftOrderId } = await params;
  const axios = await axiosServer();

  try {
    const { data } = await axios.get(Api.giftOrder.get(giftOrderId));

    if (!data?.giftOrder) {
      return (
        <ErrorState
          title="سفارش هدیه پیدا نشد"
          message="اطلاعات این سفارش هدیه دریافت نشد."
        />
      );
    }

    return <GiftOrderDetails order={data.giftOrder} />;
  } catch {
    return (
      <ErrorState
        title="خطا در دریافت سفارش هدیه"
        message="اطلاعات این سفارش هدیه دریافت نشد. لطفاً دوباره تلاش کنید."
      />
    );
  }
};

export default Page;
