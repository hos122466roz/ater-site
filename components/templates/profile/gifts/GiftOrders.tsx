"use client";

import { CheckCircle2, Clock3, Gift, Truck } from "lucide-react";
import Link from "next/link";
import SectionHeader from "../SectionHeader";
import OrderStat from "../orders/OrderStat";
import GiftOrderCard from "./GiftOrderCard";
import { useFetchData } from "@/hooks/useFetchData";
import { Api } from "@/config/api";
import Spinner from "@/components/common/spinner/Spinner";
import ErrorState from "@/components/common/error-state/ErrorState";
import { formatPersianDate } from "@/utils/formatPersianDate";
import type { GiftOrdersResponse } from "@/types/giftOrder";

const GiftOrders = () => {
  const { data, loading, error, refetch } = useFetchData<GiftOrdersResponse>(
    `${Api.giftOrder.my}?limit=50`,
  );

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center">
        <Spinner />
      </div>
    );
  }

  if (error) {
    return (
      <ErrorState
        title="خطا در دریافت سفارش‌های هدیه"
        message={error}
        onRetry={refetch}
      />
    );
  }

  const giftOrders = data?.giftOrders ?? [];
  const pending = giftOrders.filter((item) => item.status === "pending").length;
  const shipped = giftOrders.filter((item) => item.status === "shipped").length;
  const delivered = giftOrders.filter((item) => item.status === "delivered").length;

  return (
    <div className="space-y-6">
      <SectionHeader
        title="سفارش‌های هدیه"
        description="هدیه‌هایی که با کد محصول برای دیگران ارسال کرده‌اید."
      />

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <OrderStat icon={Gift} title="کل هدیه‌ها" value={giftOrders.length} />
        <OrderStat icon={Clock3} title="در انتظار بررسی" value={pending} />
        <OrderStat icon={Truck} title="ارسال شده" value={shipped} />
        <OrderStat icon={CheckCircle2} title="تحویل شده" value={delivered} />
      </div>

      <div className="space-y-4">
        {giftOrders.length === 0 ? (
          <div className="rounded-3xl border border-primary/25 bg-bg-card px-6 py-16 text-center text-text-muted">
            هنوز سفارش هدیه‌ای ثبت نکرده‌اید.
          </div>
        ) : (
          giftOrders.map((item) => (
            <Link key={item.id} href={`/profile/gifts/${item.id}`}>
              <GiftOrderCard
                orderNumber={item.orderNumber}
                productTitle={item.productTitle}
                recipientName={item.recipientName}
                date={formatPersianDate(item.createdAt)}
                status={item.status}
              />
            </Link>
          ))
        )}
      </div>
    </div>
  );
};

export default GiftOrders;
