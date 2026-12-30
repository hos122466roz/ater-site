import { Gift } from "lucide-react";
import {
  giftOrderStatusClass,
  giftOrderStatusLabel,
  normalizeGiftOrderStatus,
} from "./giftOrderStatus";

const GiftOrderCard = ({
  orderNumber,
  productTitle,
  recipientName,
  date,
  status,
}: {
  orderNumber: string;
  productTitle: string;
  recipientName: string;
  date: string;
  status: string;
}) => {
  const statusType = normalizeGiftOrderStatus(status);

  return (
    <div className="rounded-3xl border border-primary/25 bg-bg-card p-5 shadow-none transition hover:border-primary">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-bg-surface text-primary">
            <Gift size={21} />
          </div>

          <div>
            <p className="font-bold text-text-primary">{orderNumber}</p>
            <p className="mt-1 text-sm text-text-muted">{productTitle}</p>
            <p className="mt-2 font-dana text-xs text-text-muted">
              گیرنده: {recipientName} · {date}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span
            className={`rounded-full border px-3 py-1.5 text-xs font-medium ${giftOrderStatusClass[statusType]}`}
          >
            {giftOrderStatusLabel[statusType]}
          </span>

          <span className="rounded-xl border border-primary/30 px-4 py-2 text-xs text-text-muted transition hover:bg-bg-surface hover:text-text-primary">
            جزئیات
          </span>
        </div>
      </div>
    </div>
  );
};

export default GiftOrderCard;
