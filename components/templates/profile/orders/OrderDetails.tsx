"use client";

import {
  Package,
  MapPin,
  Phone,
  User,
  CalendarDays,
  CreditCard,
  Truck,
} from "lucide-react";
import OrderActions from "./OrderActions";
import {
  normalizeOrderStatus,
  orderStatusLabel,
  paymentStatusLabel,
  type PaymentStatus,
} from "./orderStatus";

type OrderItem = {
  id: number;
  title: string;
  unitPrice: number | string;
  quantity: number;
  totalPrice: number | string;
};

type OrderInvoice = {
  id: number;
  invoiceNumber: string;
  amount: number | string;
  status: string;
  refId?: string | null;
};

export type ProfileOrderDetails = {
  id: number;
  status: string;
  paymentStatus: string;
  payableAmount: number | string;
  totalPrice: number | string;
  discountAmount: number | string;
  transactionId?: string | null;
  receiverName: string;
  receiverPhone: string;
  province: string;
  city: string;
  address: string;
  postalCode: string;
  createdAt: string;
  items?: OrderItem[];
  invoice?: OrderInvoice | null;
};

const statusClass: Record<string, string> = {
  pending: "border-yellow-900/50 bg-yellow-950/40 text-yellow-400",
  paid: "border-green-900/50 bg-green-950/40 text-green-400",
  processing: "border-orange-900/50 bg-orange-950/40 text-orange-400",
  shipped: "border-blue-900/50 bg-blue-950/40 text-blue-400",
  delivered: "border-emerald-900/50 bg-emerald-950/40 text-emerald-400",
  canceled: "border-red-900/50 bg-red-950/40 text-red-400",
};

const paymentClass: Record<PaymentStatus, string> = {
  pending: "text-yellow-400",
  paid: "text-green-400",
  failed: "text-red-400",
  refunded: "text-orange-400",
};

const formatPrice = (price: number | string) => {
  return `${Number(price || 0).toLocaleString("fa-IR")} تومان`;
};

const formatDate = (date: string | Date) => {
  return new Date(date).toLocaleDateString("fa-IR");
};

export default function OrderDetails({ order }: { order: ProfileOrderDetails }) {
  const status = normalizeOrderStatus(order.status);
  const paymentStatus = (
    ["pending", "paid", "failed", "refunded"].includes(order.paymentStatus)
      ? order.paymentStatus
      : "pending"
  ) as PaymentStatus;
  const items = order.items ?? [];

  return (
    <div className="space-y-5" dir="rtl">
      <div className="rounded-3xl border border-primary/25 bg-bg-card p-5 shadow-none">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-bg-surface text-primary">
              <Package size={25} />
            </div>

            <div>
              <h1 className="text-lg font-bold text-text-primary">جزئیات سفارش</h1>

              <p className="mt-1 text-sm text-text-muted">
                کد سفارش: <span className="text-primary">{order.id}</span>
              </p>
              {order.invoice?.invoiceNumber && (
                <p className="mt-1 text-sm text-text-muted">
                  شماره فاکتور:{" "}
                  <span className="text-primary">{order.invoice.invoiceNumber}</span>
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span
              className={`rounded-full border px-4 py-2 text-xs font-medium ${statusClass[status]}`}
            >
              {orderStatusLabel[status]}
            </span>

            <span className="flex items-center gap-2 text-xs text-text-muted">
              <CalendarDays size={15} />
              {formatDate(order.createdAt)}
            </span>
          </div>
        </div>

        <div className="mt-5">
          <OrderActions
            orderId={order.id}
            invoiceId={order.invoice?.id}
            status={status}
            paymentStatus={paymentStatus}
          />
        </div>
      </div>

      <div className="rounded-3xl border border-primary/25 bg-bg-card p-5 shadow-none">
        <h2 className="mb-5 flex items-center gap-2 font-bold text-text-primary">
          <Package size={19} className="text-primary" />
          محصولات سفارش
        </h2>

        <div className="space-y-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex flex-col gap-4 rounded-2xl border border-primary/25 bg-bg-secondary p-4 sm:flex-row sm:items-center"
            >
              <div className="relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-bg-surface text-primary">
                <Package size={25} />
              </div>

              <div className="flex-1">
                <h3 className="font-bold text-text-primary">{item.title}</h3>

                <p className="mt-1 text-sm text-text-muted">
                  تعداد: {item.quantity}
                </p>
              </div>

              <div className="text-right sm:text-left">
                <p className="text-sm text-text-muted">
                  {formatPrice(item.unitPrice)}
                </p>

                <p className="mt-1 font-bold text-primary">
                  {formatPrice(item.totalPrice)}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 space-y-2 border-t border-primary/25 pt-5">
          <div className="flex items-center justify-between text-sm text-text-muted">
            <span>جمع کالاها</span>
            <span>{formatPrice(order.totalPrice)}</span>
          </div>
          <div className="flex items-center justify-between text-sm text-text-muted">
            <span>تخفیف</span>
            <span>{formatPrice(order.discountAmount)}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-medium text-text-muted">مبلغ نهایی</span>
            <span className="text-lg font-bold text-primary">
              {formatPrice(order.invoice?.amount ?? order.payableAmount)}
            </span>
          </div>
        </div>
      </div>

      <div className="rounded-3xl border border-primary/25 bg-bg-card p-5 shadow-none">
        <h2 className="mb-5 flex items-center gap-2 font-bold text-text-primary">
          <CreditCard size={19} className="text-primary" />
          اطلاعات پرداخت
        </h2>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <p className="text-xs text-text-muted">وضعیت پرداخت</p>

            <p className={`mt-1 text-sm font-medium ${paymentClass[paymentStatus]}`}>
              {paymentStatusLabel[paymentStatus]}
            </p>
          </div>

          <div>
            <p className="text-xs text-text-muted">کد پیگیری تراکنش</p>

            <p className="mt-1 text-sm text-text-primary">
              {order.transactionId || order.invoice?.refId || "ثبت نشده"}
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-3xl border border-primary/25 bg-bg-card p-5 shadow-none">
        <h2 className="mb-5 flex items-center gap-2 font-bold text-text-primary">
          <Truck size={19} className="text-primary" />
          آدرس ارسال
        </h2>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="flex items-start gap-3">
            <User size={17} className="mt-1 text-primary" />

            <div>
              <p className="text-xs text-text-muted">گیرنده</p>

              <p className="mt-1 text-sm text-text-primary">{order.receiverName}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Phone size={17} className="mt-1 text-primary" />

            <div>
              <p className="text-xs text-text-muted">شماره تماس</p>

              <p className="mt-1 text-sm text-text-primary">{order.receiverPhone}</p>
            </div>
          </div>

          <div className="flex items-start gap-3 sm:col-span-2">
            <MapPin size={17} className="mt-1 text-primary" />

            <div>
              <p className="text-xs text-text-muted">آدرس</p>

              <p className="mt-1 text-sm leading-7 text-text-primary">
                {order.province}، {order.city}، {order.address}
              </p>

              <p className="mt-2 text-xs text-text-muted">
                کد پستی: {order.postalCode}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
