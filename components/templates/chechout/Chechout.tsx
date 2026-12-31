"use client";

import React, { useEffect, useState } from "react";
import CheckoutProgress from "./CheckoutProgress";
import { useRouter, useSearchParams } from "next/navigation";
import CheckoutCart from "./main-checkout/CheckoutCart";
import { useCartStore } from "@/hooks/useCartStore";
import CheckoutSidebar from "./checkout-aside/CheckoutSidebar";
import FormAddress from "./main-checkout/FormAddress";
import { FieldValues } from "react-hook-form";
import { axiosClient } from "@/lib/axios-client.ts";
import { Api } from "@/config/api";
import iranCities from "@/data/iran-cities.json";
import InvoiceView, {
  CheckoutInvoice,
  CheckoutOrder,
} from "./main-checkout/InvoiceView";
import ErrorState from "@/components/common/error-state/ErrorState";
import Spinner from "@/components/common/spinner/Spinner";

const PENDING_CHECKOUT_KEY = "ater-pending-checkout";

const steps = {
  cart: 1,
  shipping: 2,
  review: 3,
  payment: 3,
  success: 4,
} as const;

const stepTypes = ["cart", "shipping", "review", "payment", "success"] as const;

type StepType = (typeof stepTypes)[number];

type PendingCheckout = {
  orderId: number;
  invoiceId: number;
};

const readPendingCheckout = (): PendingCheckout | null => {
  try {
    const raw = sessionStorage.getItem(PENDING_CHECKOUT_KEY);
    return raw ? (JSON.parse(raw) as PendingCheckout) : null;
  } catch {
    return null;
  }
};

const savePendingCheckout = (value: PendingCheckout) => {
  sessionStorage.setItem(PENDING_CHECKOUT_KEY, JSON.stringify(value));
};

const clearPendingCheckout = () => {
  sessionStorage.removeItem(PENDING_CHECKOUT_KEY);
};

const Chechout = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [invoiceLoading, setInvoiceLoading] = useState(false);
  const [invoiceError, setInvoiceError] = useState<string | null>(null);
  const [order, setOrder] = useState<CheckoutOrder | null>(null);
  const [invoice, setInvoice] = useState<CheckoutInvoice | null>(null);
  const { getCart } = useCartStore();

  useEffect(() => {
    getCart();
  }, [getCart]);

  const typeParam = searchParams.get("type");
  const type: StepType = stepTypes.includes(typeParam as StepType)
    ? (typeParam as StepType)
    : "cart";
  const currentStep = steps[type];
  const failedReturn = searchParams.get("status") === "failed";
  const orderId = searchParams.get("orderId");
  const invoiceId = searchParams.get("invoiceId");

  const loadInvoice = async () => {
    if (!orderId && !invoiceId) {
      setInvoiceError("فاکتوری برای نمایش پیدا نشد.");
      setOrder(null);
      setInvoice(null);
      return;
    }

    setInvoiceLoading(true);
    setInvoiceError(null);

    try {
      if (orderId) {
        const res = await axiosClient.get(Api.order.get(orderId));
        const nextOrder = res.data.order as CheckoutOrder;
        setOrder(nextOrder);
        setInvoice(nextOrder.invoice ?? null);
        if (nextOrder.invoice) {
          savePendingCheckout({
            orderId: nextOrder.id,
            invoiceId: nextOrder.invoice.id,
          });
        }
        return;
      }

      const res = await axiosClient.get(Api.invoice.get(invoiceId as string));
      const nextInvoice = res.data.invoice as CheckoutInvoice & {
        order?: CheckoutOrder;
      };
      setInvoice(nextInvoice);
      setOrder(nextInvoice.order ?? null);
      if (nextInvoice.order) {
        savePendingCheckout({
          orderId: nextInvoice.order.id,
          invoiceId: nextInvoice.id,
        });
      }
    } catch (error: any) {
      setInvoiceError(
        error.response?.data?.message || "دریافت فاکتور با مشکل مواجه شد.",
      );
    } finally {
      setInvoiceLoading(false);
    }
  };

  useEffect(() => {
    if (type !== "payment" && type !== "success" && type !== "review") return;

    if (!orderId && !invoiceId) {
      const pending = readPendingCheckout();
      if (pending) {
        router.replace(
          `/checkout?type=${type}&orderId=${pending.orderId}&invoiceId=${pending.invoiceId}${
            failedReturn ? "&status=failed" : ""
          }`,
        );
        return;
      }
    }

    loadInvoice();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [type, orderId, invoiceId, failedReturn]);

  useEffect(() => {
    if (!invoice || !order) return;

    if (invoice.status === "paid") {
      clearPendingCheckout();
      if (type !== "success") {
        router.replace(
          `/checkout?type=success&orderId=${order.id}&invoiceId=${invoice.id}${
            invoice.refId ? `&refId=${invoice.refId}` : ""
          }`,
        );
      }
      return;
    }

    if (type === "success") {
      router.replace(
        `/checkout?type=payment&orderId=${order.id}&invoiceId=${invoice.id}`,
      );
    }
  }, [invoice, order, router, type]);

  const handleAddressSubmit = async (data: FieldValues) => {
    const findName = (id: unknown) =>
      iranCities.find((item) => item.id == id)?.name;

    const toEnglish = (value: string = "") =>
      value.replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)));

    setLoading(true);
    try {
      const res = await axiosClient.post(Api.order.root, {
        receiverName: data.fullName,
        receiverPhone: toEnglish(data.phoneNumber),
        province: findName(data.provinceId),
        city: findName(data.cityId),
        address: data.address,
        postalCode: toEnglish(data.postalCode),
        description: data.description,
      });

      const createdOrder = res.data.order as CheckoutOrder;
      const createdInvoice = (res.data.invoice ||
        createdOrder.invoice) as CheckoutInvoice;

      await getCart();
      savePendingCheckout({
        orderId: createdOrder.id,
        invoiceId: createdInvoice.id,
      });
      router.push(
        `/checkout?type=payment&orderId=${createdOrder.id}&invoiceId=${createdInvoice.id}`,
      );
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handlePay = async () => {
    if (!order) return;

    setLoading(true);
    try {
      const res = await axiosClient.post(Api.order.pay(order.id));
      const paymentUrl = res.data.paymentUrl as string | undefined;

      if (!paymentUrl) {
        throw new Error("آدرس درگاه پرداخت دریافت نشد");
      }

      window.location.assign(paymentUrl);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  const nextStep = () => {
    if (type === "payment") {
      handlePay();
      return;
    }

    if (type === "success") {
      router.push("/");
      return;
    }

    const currentIndex = stepTypes.indexOf(type);

    if (currentIndex < stepTypes.length - 1) {
      const nextType = stepTypes[currentIndex + 1];
      router.push(`/checkout?type=${nextType}`);
    }
  };

  const previousStep = () => {
    const currentIndex = stepTypes.indexOf(type);

    if (currentIndex > 0) {
      const previousType = stepTypes[currentIndex - 1];
      router.push(`/checkout?type=${previousType}`);
    }
  };

  const showingInvoice = type === "payment" || type === "success" || type === "review";
  const invoiceReady = Boolean(order && invoice);
  const itemCount = order?.items?.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className="container !pt-28 sm:!pt-32">
      <CheckoutProgress currentStep={currentStep} />
      <div className="checkout_content">
        <main className="checkout_main">
          {type === "cart" && <CheckoutCart />}

          {type === "shipping" && (
            <FormAddress onSubmit={handleAddressSubmit} />
          )}

          {showingInvoice && invoiceLoading && (
            <div className="flex flex-col items-center gap-4 rounded-12 border border-secondary px-6 py-10 text-center text-primary">
              <Spinner size={42} />
              در حال دریافت فاکتور...
            </div>
          )}

          {showingInvoice && !invoiceLoading && invoiceError && (
            <ErrorState
              title="فاکتور پیدا نشد"
              message={invoiceError}
              onRetry={loadInvoice}
            />
          )}

          {showingInvoice && !invoiceLoading && invoiceReady && order && invoice && (
            <InvoiceView
              order={order}
              invoice={invoice}
              failedReturn={failedReturn}
            />
          )}
        </main>
        <CheckoutSidebar
          onNext={
            showingInvoice && !invoiceReady && type !== "success"
              ? undefined
              : nextStep
          }
          onPrevious={previousStep}
          showPrevious={type === "shipping"}
          buttonText={
            type === "cart"
              ? "ادامه ثبت سفارش"
              : type === "shipping"
                ? "ثبت سفارش و مشاهده فاکتور"
                : type === "payment" || type === "review"
                  ? invoice?.status === "failed" || failedReturn
                    ? "پرداخت مجدد"
                    : "پرداخت"
                  : "بازگشت به فروشگاه"
          }
          formId={type === "shipping" ? "address-form" : undefined}
          loading={loading || invoiceLoading}
          requireCart={type === "cart" || type === "shipping"}
          itemCount={showingInvoice ? itemCount : undefined}
          productsTotal={
            showingInvoice && order ? Number(order.totalPrice) : undefined
          }
          discountAmount={
            showingInvoice && order ? Number(order.discountAmount) : undefined
          }
          payableAmount={
            showingInvoice && invoice
              ? Number(invoice.amount)
              : showingInvoice && order
                ? Number(order.payableAmount)
                : undefined
          }
        />
      </div>
    </div>
  );
};

export default Chechout;
