import {
  Gift,
  MapPin,
  Phone,
  User,
  CalendarDays,
  Hash,
  FileText,
} from "lucide-react";
import type { GiftOrder } from "@/types/giftOrder";
import {
  giftOrderStatusClass,
  giftOrderStatusLabel,
  normalizeGiftOrderStatus,
} from "./giftOrderStatus";
import { formatPersianDate } from "@/utils/formatPersianDate";

const GiftOrderDetails = ({ order }: { order: GiftOrder }) => {
  const status = normalizeGiftOrderStatus(order.status);

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-primary/25 bg-bg-card p-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <p className="text-sm text-text-muted">سفارش هدیه</p>
            <h2 className="mt-1 text-2xl font-bold text-text-primary">
              {order.orderNumber}
            </h2>
          </div>

          <span
            className={`w-fit rounded-full border px-3 py-1.5 text-xs font-medium ${giftOrderStatusClass[status]}`}
          >
            {giftOrderStatusLabel[status]}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-3xl border border-primary/25 bg-bg-card p-5">
          <div className="mb-4 flex items-center gap-2 text-primary">
            <Gift size={18} />
            <h3 className="font-semibold text-text-primary">محصول</h3>
          </div>
          <p className="text-text-primary">{order.productTitle}</p>
          <p className="mt-2 text-sm text-text-muted">کد: {order.code}</p>
        </div>

        <div className="rounded-3xl border border-primary/25 bg-bg-card p-5">
          <div className="mb-4 flex items-center gap-2 text-primary">
            <CalendarDays size={18} />
            <h3 className="font-semibold text-text-primary">تاریخ ثبت</h3>
          </div>
          <p className="text-text-primary">{formatPersianDate(order.createdAt)}</p>
        </div>
      </div>

      <div className="rounded-3xl border border-primary/25 bg-bg-card p-5">
        <div className="mb-4 flex items-center gap-2 text-primary">
          <User size={18} />
          <h3 className="font-semibold text-text-primary">گیرنده</h3>
        </div>

        <div className="grid grid-cols-1 gap-3 text-sm md:grid-cols-2">
          <p className="text-text-primary">{order.recipientName}</p>
          <p className="flex items-center gap-2 text-text-muted">
            <Phone size={15} />
            {order.recipientPhone}
          </p>
          <p className="flex items-center gap-2 text-text-muted">
            <MapPin size={15} />
            {order.province}، {order.city}
          </p>
          <p className="flex items-center gap-2 text-text-muted">
            <Hash size={15} />
            پلاک {order.plaque} · کد پستی {order.postalCode}
          </p>
          <p className="md:col-span-2 text-text-muted">{order.address}</p>
          {order.description ? (
            <p className="md:col-span-2 flex items-start gap-2 text-text-muted">
              <FileText size={15} className="mt-0.5" />
              {order.description}
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default GiftOrderDetails;
