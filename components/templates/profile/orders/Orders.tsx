"use client";

import SectionHeader from "../SectionHeader";
import OrderStat from "./OrderStat";
import OrderCard from "./OrderCard";
import { CheckCircle2, Clock3, ShoppingBag, Truck } from "lucide-react";
import { useFetchData } from "@/hooks/useFetchData";
import { Api } from "@/config/api";
import Spinner from "@/components/common/spinner/Spinner";
import { formatPersianDate } from "@/utils/formatPersianDate";
import Link from "next/link";
import ErrorState from "@/components/common/error-state/ErrorState";

type OrderInvoice = {
  id: number;
  invoiceNumber: string;
  amount: number | string;
  status: string;
};

type ProfileOrder = {
  id: number;
  status: string;
  paymentStatus: string;
  payableAmount: number | string;
  createdAt: string;
  invoice?: OrderInvoice | null;
};

type OrdersResponse = {
  orders: ProfileOrder[];
  stats?: {
    total: number;
    pending: number;
    paid: number;
    processing: number;
    shipped: number;
    delivered: number;
    canceled: number;
  };
  pagination?: {
    total: number;
  };
};

const formatPrice = (price: number | string) =>
  `${Number(price || 0).toLocaleString("fa-IR")} تومان`;

const Orders = () => {
  const { data, loading, error, refetch } = useFetchData<OrdersResponse>(
    `${Api.order.list}?limit=50`,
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
        title="خطا در دریافت سفارش‌ها"
        message={error}
        onRetry={refetch}
      />
    );
  }

  const orders = data?.orders ?? [];
  const stats = data?.stats;

  return (
    <div className="space-y-6">
      <SectionHeader
        title="سفارش‌های من"
        description="تاریخچه سفارش‌های خود را مشاهده کنید."
      />

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <OrderStat
          icon={ShoppingBag}
          title="کل سفارش‌ها"
          value={stats?.total ?? orders.length}
        />

        <OrderStat
          icon={Clock3}
          title="در انتظار پرداخت"
          value={stats?.pending ?? 0}
        />

        <OrderStat
          icon={Truck}
          title="در حال ارسال"
          value={stats?.shipped ?? 0}
        />

        <OrderStat
          icon={CheckCircle2}
          title="تحویل شده"
          value={stats?.delivered ?? 0}
        />
      </div>

      <div className="space-y-4">
        {orders.length === 0 ? (
          <div className="rounded-3xl border border-primary/25 bg-bg-card px-6 py-16 text-center text-text-muted">
            هنوز سفارشی ثبت نکرده‌اید.
          </div>
        ) : (
          orders.map((item) => (
            <Link key={item.id} href={`/profile/orders/${item.id}`}>
              <OrderCard
                id={item.id}
                date={formatPersianDate(item.createdAt)}
                price={formatPrice(item.invoice?.amount ?? item.payableAmount)}
                status={item.status}
              />
            </Link>
          ))
        )}
      </div>
    </div>
  );
};

export default Orders;
