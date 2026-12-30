import type { GiftOrderStatus } from "@/types/giftOrder";

export const giftOrderStatusLabel: Record<GiftOrderStatus, string> = {
  pending: "در انتظار بررسی",
  processing: "در حال آماده‌سازی",
  shipped: "ارسال شده",
  delivered: "تحویل داده شده",
  canceled: "لغو شده",
};

export const giftOrderStatusClass: Record<GiftOrderStatus, string> = {
  pending: "border-yellow-900/50 bg-yellow-950/40 text-yellow-400",
  processing: "border-orange-900/50 bg-orange-950/40 text-orange-400",
  shipped: "border-blue-900/50 bg-blue-950/40 text-blue-400",
  delivered: "border-emerald-900/50 bg-emerald-950/40 text-emerald-400",
  canceled: "border-red-900/50 bg-red-950/40 text-red-400",
};

export const giftOrderTransitions: Record<GiftOrderStatus, GiftOrderStatus[]> = {
  pending: ["processing", "canceled"],
  processing: ["shipped", "canceled"],
  shipped: ["delivered"],
  delivered: [],
  canceled: [],
};

export const normalizeGiftOrderStatus = (status?: string): GiftOrderStatus => {
  if (
    status === "pending" ||
    status === "processing" ||
    status === "shipped" ||
    status === "delivered" ||
    status === "canceled"
  ) {
    return status;
  }
  return "pending";
};
