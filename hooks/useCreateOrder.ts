"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FieldValues } from "react-hook-form";
import { Api } from "@/config/api";
import { axiosClient } from "@/lib/axios-client.ts";
import { useCartStore } from "./useCartStore";

// اعداد فارسی و عربی را انگلیسی می‌کند
const toEnglishDigits = (value: string) =>
  value
    .replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));

// اگر سلکت آبجکت برگرداند، اسم آن فرستاده می‌شود
const toText = (value: any) =>
  typeof value === "object" ? (value?.label ?? value?.name) : value;

export function useCreateOrder() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const getCart = useCartStore((s) => s.getCart);

  const createOrder = async (data: FieldValues) => {
    setLoading(true);
    try {
      await axiosClient.post(Api.order.root, {
        receiverName: data.fullName,
        receiverPhone: toEnglishDigits(data.phoneNumber),
        province: toText(data.province),
        city: toText(data.city),
        address: data.address,
        postalCode: toEnglishDigits(data.postalCode),
        description: data.description,
      });

      await getCart(); // سبد بعد از ثبت سفارش خالی می‌شود
      router.push("/");
    } catch (error) {
      console.error(error); // پیام خطا را interceptor نشان می‌دهد
    } finally {
      setLoading(false);
    }
  };

  return { createOrder, loading };
}
