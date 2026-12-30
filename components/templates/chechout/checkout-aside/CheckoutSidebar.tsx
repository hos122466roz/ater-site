"use client";

import React from "react";
import { useCartStore } from "@/hooks/useCartStore";
import { ArrowLeft, Package, Truck, Tag, Wallet } from "lucide-react";
import ButtonFill from "@/components/common/buttons/ButtonFill";

type CheckoutSidebarProps = {
  onNext?: () => void;
  onPrevious?: () => void;
  showPrevious?: boolean;
  buttonText?: string;
  formId?: string; // ← اضافه شد
  loading: boolean;
  requireCart?: boolean;
  itemCount?: number;
  productsTotal?: number;
  discountAmount?: number;
  payableAmount?: number;
};

const CheckoutSidebar = ({
  onNext,
  onPrevious,
  showPrevious = false,
  buttonText = "ادامه ثبت سفارش",
  formId,
  loading,
  requireCart = true,
  itemCount,
  productsTotal,
  discountAmount,
  payableAmount,
}: CheckoutSidebarProps) => {
  const { cart, summary } = useCartStore();

  const totalQuantity =
    itemCount ?? cart.reduce((total, item) => total + item.quantity, 0);

  const resolvedProductsTotal = productsTotal ?? summary.totalPrice;
  const discount = discountAmount ?? summary.discountAmount;
  const shippingCost = 0;
  const finalPrice = (payableAmount ?? summary.payableAmount) + shippingCost;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("fa-IR").format(price);
  };
  return (
    <aside className="checkout_sidebar" dir="rtl">
      {/* Header */}
      <div className="checkout_sidebar_header">
        <div className="checkout_sidebar_title">
          <Wallet size={20} />

          <div>
            <span>خلاصه سفارش</span>
            <small>{formatPrice(totalQuantity)} کالا</small>
          </div>
        </div>
      </div>

      {/* Financial Info */}
      <div className="checkout_financial_info">
        {/* Products */}
        <div className="checkout_price_row">
          <div className="checkout_price_label">
            <Package size={17} />
            <span>جمع کالاها</span>
          </div>

          <strong>{formatPrice(resolvedProductsTotal)} تومان</strong>
        </div>

        {/* Discount */}
        <div className="checkout_price_row">
          <div className="checkout_price_label">
            <Tag size={17} />
            <span>تخفیف</span>
          </div>

          <strong className="discount">
            {discount > 0 ? `- ${formatPrice(discount)}` : "۰ تومان"}
          </strong>
        </div>

        {/* Shipping */}
        <div className="checkout_price_row">
          <div className="checkout_price_label">
            <Truck size={17} />
            <span>هزینه ارسال</span>
          </div>

          <strong>
            {shippingCost > 0 ? `${formatPrice(shippingCost)} تومان` : "رایگان"}
          </strong>
        </div>
      </div>

      {/* Divider */}
      <div className="checkout_sidebar_divider bg-secondary/20" />

      {/* Final Price */}
      <div className="checkout_total">
        <span>مبلغ قابل پرداخت</span>

        <div className="font-dana">
          <strong>{formatPrice(finalPrice)}</strong>

          <small>تومان</small>
        </div>
      </div>

      {/* Actions */}
      <div className="checkout_sidebar_actions">
        {showPrevious && (
          <button
            type="button"
            className="checkout_back_btn"
            onClick={onPrevious}
          >
            مرحله قبل
          </button>
        )}

        {onNext && (
          <ButtonFill
            form={formId}
            label={buttonText}
            classStyle="!max-w-full"
            type={formId ? "submit" : "button"}
            clicked={formId ? undefined : onNext}
            isLoading={loading}
            disabled={loading || (requireCart && cart.length === 0)}
          />
        )}
      </div>
    </aside>
  );
};

export default CheckoutSidebar;
