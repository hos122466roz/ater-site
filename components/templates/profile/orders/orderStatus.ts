export type OrderStatus =
  | "pending"
  | "paid"
  | "processing"
  | "shipped"
  | "delivered"
  | "canceled";

export type PaymentStatus = "pending" | "paid" | "failed" | "refunded";

export const orderStatusLabel: Record<OrderStatus, string> = {
  pending: "در انتظار پرداخت",
  paid: "پرداخت شده",
  processing: "در حال آماده‌سازی",
  shipped: "ارسال شده",
  delivered: "تحویل داده شده",
  canceled: "لغو شده",
};

export const paymentStatusLabel: Record<PaymentStatus, string> = {
  pending: "در انتظار پرداخت",
  paid: "پرداخت موفق",
  failed: "پرداخت ناموفق",
  refunded: "مبلغ برگشت داده شده",
};

export const normalizeOrderStatus = (status?: string): OrderStatus => {
  if (status === "cancelled") return "canceled";
  if (
    status === "pending" ||
    status === "paid" ||
    status === "processing" ||
    status === "shipped" ||
    status === "delivered" ||
    status === "canceled"
  ) {
    return status;
  }
  return "pending";
};
