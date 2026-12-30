"use client";

import { MapPin, Package, Phone, Receipt, User } from "lucide-react";

export type CheckoutOrderItem = {
  id: number;
  title: string;
  unitPrice: number;
  discountPercent: number;
  quantity: number;
  totalPrice: number;
};

export type CheckoutInvoice = {
  id: number;
  invoiceNumber: string;
  orderId: number;
  amount: number | string;
  status: "pending" | "paid" | "failed" | "canceled" | "refunded" | string;
  refId?: string | null;
  paidAt?: string | null;
};

export type CheckoutOrder = {
  id: number;
  status: string;
  totalPrice: number | string;
  discountAmount: number | string;
  payableAmount: number | string;
  paymentStatus: string;
  transactionId?: string | null;
  receiverName: string;
  receiverPhone: string;
  province: string;
  city: string;
  address: string;
  postalCode: string;
  createdAt: string;
  items?: CheckoutOrderItem[];
  invoice?: CheckoutInvoice | null;
};

const invoiceStatusLabel: Record<string, string> = {
  pending: "در انتظار پرداخت",
  paid: "پرداخت شده",
  failed: "پرداخت ناموفق",
  canceled: "لغو شده",
  refunded: "بازگشت وجه",
};

const formatPrice = (price: number | string) =>
  `${Number(price || 0).toLocaleString("fa-IR")} تومان`;

const formatDate = (date?: string | null) =>
  date ? new Date(date).toLocaleString("fa-IR") : "-";

type InvoiceViewProps = {
  order: CheckoutOrder;
  invoice: CheckoutInvoice;
  failedReturn?: boolean;
};

const InvoiceView = ({ order, invoice, failedReturn = false }: InvoiceViewProps) => {
  const items = order.items ?? [];
  const isPaid = invoice.status === "paid" || order.paymentStatus === "paid";
  const isFailed = failedReturn || invoice.status === "failed";

  return (
    <div className="space-y-4" dir="rtl">
      <div className="overflow-hidden rounded-12 border border-secondary px-6 py-4">
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3 border-b border-secondary/20 pb-4">
          <div>
            <strong className="flex items-center gap-2 text-xl text-primary">
              <Receipt size={20} />
              فاکتور سفارش
            </strong>
            <p className="mt-2 text-sm text-text-muted">
              شماره فاکتور:{" "}
              <span className="text-primary">{invoice.invoiceNumber}</span>
            </p>
            <p className="mt-1 text-sm text-text-muted">
              شماره سفارش: <span className="text-primary">{order.id}</span>
            </p>
          </div>

          <span
            className={`rounded-full border px-4 py-2 text-xs font-medium ${
              isPaid
                ? "border-green-900/50 bg-green-950/40 text-green-400"
                : isFailed
                  ? "border-red-900/50 bg-red-950/40 text-red-400"
                  : "border-yellow-900/50 bg-yellow-950/40 text-yellow-400"
            }`}
          >
            {isPaid
              ? "پرداخت شده"
              : isFailed
                ? "پرداخت ناموفق"
                : invoiceStatusLabel[invoice.status] || "در انتظار پرداخت"}
          </span>
        </div>

        {isFailed && !isPaid && (
          <p className="mb-4 rounded-12 border border-red-900/40 bg-red-950/30 px-4 py-3 text-sm text-red-300">
            پرداخت انجام نشد. می‌توانید دوباره روی پرداخت بزنید و به درگاه بروید.
          </p>
        )}

        {isPaid && (
          <p className="mb-4 rounded-12 border border-green-900/40 bg-green-950/30 px-4 py-3 text-sm text-green-300">
            پرداخت با موفقیت انجام شد
            {invoice.refId ? ` — کد پیگیری: ${invoice.refId}` : ""}.
          </p>
        )}

        <div className="space-y-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-3 border-b border-secondary/15 pb-3 text-primary last:border-b-0"
            >
              <div className="flex items-start gap-3">
                <Package size={18} className="mt-1 shrink-0" />
                <div>
                  <p>{item.title}</p>
                  <p className="mt-1 text-xs text-text-muted">
                    {item.quantity.toLocaleString("fa-IR")} عدد ×{" "}
                    {formatPrice(item.unitPrice)}
                  </p>
                </div>
              </div>
              <strong>{formatPrice(item.totalPrice)}</strong>
            </div>
          ))}
        </div>

        <div className="mt-4 space-y-2 border-t border-secondary/20 pt-4 text-sm">
          <div className="flex items-center justify-between text-text-muted">
            <span>جمع کالاها</span>
            <span>{formatPrice(order.totalPrice)}</span>
          </div>
          <div className="flex items-center justify-between text-text-muted">
            <span>تخفیف</span>
            <span>{formatPrice(order.discountAmount)}</span>
          </div>
          <div className="flex items-center justify-between font-bold text-primary">
            <span>مبلغ قابل پرداخت</span>
            <span>{formatPrice(invoice.amount || order.payableAmount)}</span>
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-12 border border-secondary px-6 py-4">
        <strong className="mb-4 flex text-xl text-primary">اطلاعات ارسال</strong>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex items-start gap-3 text-primary">
            <User size={17} className="mt-1" />
            <div>
              <p className="text-xs text-text-muted">گیرنده</p>
              <p className="mt-1 text-sm">{order.receiverName}</p>
            </div>
          </div>
          <div className="flex items-start gap-3 text-primary">
            <Phone size={17} className="mt-1" />
            <div>
              <p className="text-xs text-text-muted">شماره تماس</p>
              <p className="mt-1 text-sm" dir="ltr">
                {order.receiverPhone}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 text-primary sm:col-span-2">
            <MapPin size={17} className="mt-1" />
            <div>
              <p className="text-xs text-text-muted">آدرس</p>
              <p className="mt-1 text-sm leading-7">
                {order.province}، {order.city}، {order.address}
              </p>
              <p className="mt-2 text-xs text-text-muted">
                کد پستی: {order.postalCode}
              </p>
            </div>
          </div>
        </div>
        <p className="mt-4 text-xs text-text-muted">
          تاریخ ثبت: {formatDate(order.createdAt)}
          {invoice.paidAt ? ` — تاریخ پرداخت: ${formatDate(invoice.paidAt)}` : ""}
        </p>
      </div>
    </div>
  );
};

export default InvoiceView;
