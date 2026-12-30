"use client";

import { Api } from "@/config/api";
import { axiosClient } from "@/lib/axios-client.ts";
import { useRouter } from "next/navigation";
import { useState } from "react";

type OrderActionsProps = {
  orderId: number;
  invoiceId?: number | null;
  status: string;
  paymentStatus: string;
};

const OrderActions = ({
  orderId,
  invoiceId,
  status,
  paymentStatus,
}: OrderActionsProps) => {
  const router = useRouter();
  const [loading, setLoading] = useState<"pay" | "cancel" | null>(null);

  const canPay = status === "pending" && paymentStatus !== "paid";
  const canCancel = status === "pending";

  if (!canPay && !canCancel) return null;

  const goToInvoice = () => {
    const params = new URLSearchParams({
      type: "payment",
      orderId: String(orderId),
    });
    if (invoiceId) params.set("invoiceId", String(invoiceId));
    router.push(`/checkout?${params.toString()}`);
  };

  const cancelOrder = async () => {
    setLoading("cancel");
    try {
      await axiosClient.patch(Api.order.cancel(orderId));
      router.refresh();
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="flex flex-wrap gap-3">
      {canPay && (
        <button
          type="button"
          onClick={goToInvoice}
          disabled={loading !== null}
          className="rounded-xl bg-primary px-5 py-3 text-sm font-medium text-bg-secondary transition hover:opacity-90 disabled:opacity-60"
        >
          مشاهده فاکتور و پرداخت
        </button>
      )}

      {canCancel && (
        <button
          type="button"
          onClick={cancelOrder}
          disabled={loading !== null}
          className="rounded-xl border border-red-900/50 px-5 py-3 text-sm text-red-400 transition hover:bg-red-950/30 disabled:opacity-60"
        >
          {loading === "cancel" ? "در حال لغو..." : "لغو سفارش"}
        </button>
      )}
    </div>
  );
};

export default OrderActions;
