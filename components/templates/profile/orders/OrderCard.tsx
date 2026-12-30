import { Package } from "lucide-react";
import {
  normalizeOrderStatus,
  orderStatusLabel,
  type OrderStatus,
} from "./orderStatus";

const statusClass: Record<OrderStatus, string> = {
  pending: "bg-yellow-950/40 text-yellow-400 border-yellow-900/50",
  paid: "bg-green-950/40 text-green-400 border-green-900/50",
  processing: "bg-orange-950/40 text-orange-400 border-orange-900/50",
  shipped: "bg-blue-950/40 text-blue-400 border-blue-900/50",
  delivered: "bg-emerald-950/40 text-emerald-400 border-emerald-900/50",
  canceled: "bg-red-950/40 text-red-400 border-red-900/50",
};

const OrderCard = ({
  id,
  date,
  price,
  status,
}: {
  id: string | number;
  date: string;
  price: string;
  status: string;
}) => {
  const statusType = normalizeOrderStatus(status);

  return (
    <div className="rounded-3xl border border-primary/25 bg-bg-card p-5 shadow-none transition hover:border-primary">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-bg-surface text-primary">
            <Package size={21} />
          </div>

          <div>
            <p className="font-bold text-text-primary">سفارش {id}</p>

            <p className="mt-2 font-dana text-xs text-text-muted">{date}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span
            className={`rounded-full border px-3 py-1.5 text-xs font-medium ${statusClass[statusType]}`}
          >
            {orderStatusLabel[statusType]}
          </span>

          <span className="text-sm font-bold font-dana text-text-primary">{price}</span>

          <span className="rounded-xl border border-primary/30 px-4 py-2 text-xs text-text-muted transition hover:bg-bg-surface hover:text-text-primary">
            جزئیات
          </span>
        </div>
      </div>
    </div>
  );
};

export default OrderCard;
export type { OrderStatus };
