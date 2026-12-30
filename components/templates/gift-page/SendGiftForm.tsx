"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm, SubmitHandler } from "react-hook-form";
import {
  Send,
  Loader2,
  AlertCircle,
  CheckCircle2,
  Gift,
  User,
  Phone,
  MapPin,
  Building2,
  Hash,
  Home,
  FileText,
  type LucideIcon,
} from "lucide-react";
import { Api } from "@/config/api";
import { axiosClient } from "@/lib/axios-client.ts";

interface FormValues {
  senderName: string;
  senderPhone: string;
  fullName: string;
  phoneNumber: string;
  province: string;
  city: string;
  address: string;
  plaque: string;
  postalCode: string;
  description: string;
}

interface Product {
  id: number;
  title: string;
}

interface ProductCode {
  code: string;
  product: Product;
  status: "unused" | "used";
  usedAt?: string;
}

interface CheckCodeResponse {
  success: boolean;
  valid: boolean;
  message: string;
  code: ProductCode;
}

interface CreateGiftOrderResponse {
  success: boolean;
  message: string;
  giftOrder: { orderNumber: string };
}

const toEnglishDigits = (value: string) =>
  value
    .replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));

const getErrorMessage = (error: unknown, fallback: string) =>
  (error as { response?: { data?: { message?: string } } })?.response?.data
    ?.message || fallback;

const inputClass =
  "w-full rounded-xl border border-primary/30 bg-bg-surface py-3 pl-4 pr-11 text-sm text-text-primary outline-none focus:border-primary";

interface FieldProps {
  label: string;
  icon: LucideIcon;
  error?: string;
  className?: string;
  children: React.ReactNode;
}

const Field = ({
  label,
  icon: Icon,
  error,
  className,
  children,
}: FieldProps) => (
  <div className={className}>
    <label className="mb-2 block text-sm text-text-primary">{label}</label>

    <div className="relative">
      <Icon
        size={18}
        className="pointer-events-none absolute right-4 top-3.5 text-primary/70"
      />

      {children}
    </div>

    {error && <p className="mt-2 text-xs text-red-400">{error}</p>}
  </div>
);

interface SectionHeaderProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

const SectionHeader = ({
  icon: Icon,
  title,
  description,
}: SectionHeaderProps) => (
  <div className="mb-6 flex items-start gap-3">
    <div className="rounded-xl bg-primary/10 p-2.5 text-primary">
      <Icon size={22} />
    </div>

    <div>
      <h2 className="text-xl font-bold text-text-primary">{title}</h2>

      <p className="mt-1 text-sm text-text-muted">{description}</p>
    </div>
  </div>
);

const SendGiftForm = () => {
  const searchParams = useSearchParams();
  const code = searchParams.get("code");

  const [orderNumber, setOrderNumber] = useState<string | null>(null);
  const [checking, setChecking] = useState(true);
  const [codeValid, setCodeValid] = useState(false);
  const [product, setProduct] = useState<Product | null>(null);
  const [checkMessage, setCheckMessage] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>();

  useEffect(() => {
    const checkGiftCode = async () => {
      if (!code) {
        setCheckMessage("کد هدیه در آدرس صفحه وجود ندارد");
        setChecking(false);
        return;
      }

      try {
        const { data } = await axiosClient.get<CheckCodeResponse>(
          Api.productCode.getCheckCode(encodeURIComponent(code)),
        );

        setCodeValid(Boolean(data.valid));
        setProduct(data.code?.product ?? null);
        setCheckMessage(data.message);
      } catch (error: unknown) {
        setCheckMessage(
          getErrorMessage(error, "بررسی کد هدیه با خطا مواجه شد"),
        );
        setCodeValid(false);
      } finally {
        setChecking(false);
      }
    };

    checkGiftCode();
  }, [code]);

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    try {
      const res = await axiosClient.post<CreateGiftOrderResponse>(
        Api.giftOrder.create,
        {
          code,
          senderName: data.senderName.trim(),
          senderPhone: toEnglishDigits(data.senderPhone),
          fullName: data.fullName.trim(),
          phoneNumber: toEnglishDigits(data.phoneNumber),
          province: data.province.trim(),
          city: data.city.trim(),
          address: data.address.trim(),
          plaque: toEnglishDigits(data.plaque),
          postalCode: toEnglishDigits(data.postalCode),
          description: data.description.trim(),
        },
      );

      setOrderNumber(res.data.giftOrder.orderNumber);
    } catch {
      // پیام خطا را interceptor نشان می‌دهد
    }
  };

  if (checking) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-primary">
        <Loader2 size={42} className="animate-spin" />
        <p>در حال بررسی اعتبار کد هدیه...</p>
      </div>
    );
  }

  if (!codeValid) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center px-5 text-center">
        <div className="mb-5 rounded-full bg-red-500/10 p-5 text-red-400">
          <AlertCircle size={42} />
        </div>

        <h2 className="text-xl font-bold text-text-primary">
          کد هدیه قابل استفاده نیست
        </h2>

        <p className="mt-3 text-sm text-text-muted">{checkMessage}</p>
      </div>
    );
  }

  if (orderNumber) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center px-5 text-center">
        <div className="mb-5 rounded-full bg-green-500/10 p-5 text-green-400">
          <CheckCircle2 size={42} />
        </div>

        <h2 className="text-xl font-bold text-text-primary">سفارش هدیه ثبت شد</h2>

        <p className="mt-3 text-sm text-text-muted">
          شماره سفارش شما: <span className="text-primary">{orderNumber}</span>
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <div className="mb-6 flex items-center gap-3 rounded-xl border border-green-500/20 bg-green-500/5 p-4">
        <CheckCircle2 className="text-green-500" size={25} />

        <div>
          <p className="font-semibold text-green-400">کد هدیه معتبر است</p>

          <p className="mt-1 flex items-center gap-1.5 text-sm text-text-muted">
            <Gift size={15} />
            محصول: {product?.title}
          </p>
        </div>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="rounded-2xl bg-bg-card p-6 md:p-8"
      >
        <SectionHeader
          icon={User}
          title="اطلاعات فرستنده"
          description="نام و شماره تماس خودتان را وارد کنید."
        />

        <div className="mb-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          <Field
            label="نام و نام خانوادگی شما"
            icon={User}
            error={errors.senderName?.message}
          >
            <input
              {...register("senderName", {
                required: "نام فرستنده الزامی است",
              })}
              placeholder="نام و نام خانوادگی"
              className={inputClass}
            />
          </Field>

          <Field
            label="شماره تماس شما"
            icon={Phone}
            error={errors.senderPhone?.message}
          >
            <input
              {...register("senderPhone", {
                required: "شماره تماس فرستنده الزامی است",
                validate: (value) =>
                  /^09\d{9}$/.test(toEnglishDigits(value)) ||
                  "شماره تماس معتبر نیست",
              })}
              placeholder="09123456789"
              inputMode="numeric"
              className={inputClass}
            />
          </Field>
        </div>

        <SectionHeader
          icon={Gift}
          title="اطلاعات گیرنده هدیه"
          description="اطلاعات شخصی فردی که قرار است هدیه برای او ارسال شود را وارد کنید."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <Field
            label="نام و نام خانوادگی"
            icon={User}
            error={errors.fullName?.message}
          >
            <input
              {...register("fullName", {
                required: "نام و نام خانوادگی الزامی است",
              })}
              placeholder="نام و نام خانوادگی"
              className={inputClass}
            />
          </Field>

          <Field
            label="شماره تماس"
            icon={Phone}
            error={errors.phoneNumber?.message}
          >
            <input
              {...register("phoneNumber", {
                required: "شماره تماس الزامی است",
                validate: (value) =>
                  /^09\d{9}$/.test(toEnglishDigits(value)) ||
                  "شماره تماس معتبر نیست",
              })}
              placeholder="09123456789"
              inputMode="numeric"
              className={inputClass}
            />
          </Field>

          <Field label="استان" icon={MapPin} error={errors.province?.message}>
            <input
              {...register("province", { required: "استان الزامی است" })}
              placeholder="استان"
              className={inputClass}
            />
          </Field>

          <Field label="شهر" icon={Building2} error={errors.city?.message}>
            <input
              {...register("city", { required: "شهر الزامی است" })}
              placeholder="شهر"
              className={inputClass}
            />
          </Field>

          <Field label="پلاک" icon={Hash} error={errors.plaque?.message}>
            <input
              {...register("plaque", { required: "پلاک الزامی است" })}
              placeholder="پلاک"
              className={inputClass}
            />
          </Field>

          <Field
            label="کد پستی"
            icon={Hash}
            error={errors.postalCode?.message}
          >
            <input
              {...register("postalCode", {
                required: "کد پستی الزامی است",
                validate: (value) =>
                  /^\d{10}$/.test(toEnglishDigits(value)) ||
                  "کد پستی باید ۱۰ رقم باشد",
              })}
              placeholder="کد پستی ۱۰ رقمی"
              inputMode="numeric"
              className={inputClass}
            />
          </Field>

          <Field
            label="آدرس کامل"
            icon={Home}
            error={errors.address?.message}
            className="md:col-span-2"
          >
            <textarea
              {...register("address", { required: "آدرس الزامی است" })}
              rows={4}
              placeholder="آدرس کامل گیرنده..."
              className={`${inputClass} resize-none`}
            />
          </Field>

          <Field
            label="توضیحات"
            icon={FileText}
            error={errors.description?.message}
            className="md:col-span-2"
          >
            <textarea
              {...register("description")}
              rows={3}
              placeholder="توضیحات اختیاری برای ارسال..."
              className={`${inputClass} resize-none`}
            />
          </Field>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 font-medium text-bg-secondary transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isSubmitting ? (
            <Loader2 size={18} className="animate-spin" />
          ) : (
            <Send size={18} />
          )}

          {isSubmitting ? "در حال ثبت اطلاعات..." : "ثبت اطلاعات و ارسال هدیه"}
        </button>
      </form>
    </div>
  );
};

export default SendGiftForm;
