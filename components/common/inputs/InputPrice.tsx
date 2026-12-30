"use client";

import React, { useState } from "react";
import {
  FieldErrors,
  FieldValues,
  UseFormRegister,
  UseFormSetValue,
} from "react-hook-form";

interface InputPriceProps {
  id: string;
  label: string;
  register: UseFormRegister<FieldValues>;
  setValue: UseFormSetValue<FieldValues>;

  errors: FieldErrors;
  required?: boolean;
  disabled?: boolean;
  textWhite?: boolean;
}

const InputPrice: React.FC<InputPriceProps> = ({
  id,
  label,
  errors,
  required,
  disabled,
  textWhite = true,
  setValue,
}) => {
  const [price, setPrice] = useState("");

  const formatNumber = (value: string) => {
    const number = value.replace(/\D/g, "");

    if (!number) return "";

    return Number(number).toLocaleString("en-US");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
     const value = e.target.value;

  const formattedValue = formatNumber(value);

  setPrice(formattedValue);

  const numericValue = Number(formattedValue.replace(/,/g, "")) || 0;

  setValue(id, numericValue, {
    shouldValidate: true,
    shouldDirty: true,
  });
};


  const numberToWords = (num: number): string => {
    if (!num) return "";

    const ones = [
      "",
      "یک",
      "دو",
      "سه",
      "چهار",
      "پنج",
      "شش",
      "هفت",
      "هشت",
      "نه",
    ];

    const teens = [
      "ده",
      "یازده",
      "دوازده",
      "سیزده",
      "چهارده",
      "پانزده",
      "شانزده",
      "هفده",
      "هجده",
      "نوزده",
    ];

    const tens = [
      "",
      "",
      "بیست",
      "سی",
      "چهل",
      "پنجاه",
      "شصت",
      "هفتاد",
      "هشتاد",
      "نود",
    ];

    const hundreds = [
      "",
      "صد",
      "دویست",
      "سیصد",
      "چهارصد",
      "پانصد",
      "ششصد",
      "هفتصد",
      "هشتصد",
      "نهصد",
    ];

    const scales = ["", "هزار", "میلیون", "میلیارد", "تریلیون"];

    const threeDigitsToWords = (n: number): string => {
      const result: string[] = [];

      const h = Math.floor(n / 100);
      const remainder = n % 100;

      if (h) {
        result.push(hundreds[h]);
      }

      if (remainder >= 10 && remainder <= 19) {
        result.push(teens[remainder - 10]);
      } else {
        const t = Math.floor(remainder / 10);
        const o = remainder % 10;

        if (t) {
          result.push(tens[t]);
        }

        if (o) {
          result.push(ones[o]);
        }
      }

      return result.join(" و ");
    };

    const parts: string[] = [];
    let scaleIndex = 0;
    let remaining = num;

    while (remaining > 0) {
      const chunk = remaining % 1000;

      if (chunk) {
        const words = threeDigitsToWords(chunk);

        if (scales[scaleIndex]) {
          parts.unshift(`${words} ${scales[scaleIndex]}`);
        } else {
          parts.unshift(words);
        }
      }

      remaining = Math.floor(remaining / 1000);
      scaleIndex++;
    }

    return parts.join(" و ");
  };

  const numericPrice = Number(price.replace(/,/g, ""));

  return (
    <div className="w-full">
      <label
        htmlFor={id}
        className={`mb-2 block font-dana text-sm ${
          errors[id] ? "text-rose-500" : "text-text-muted"
        }`}
      >
        {required ? <span className="ml-1 text-rose-500">*</span> : null}
        {label}
      </label>
      <input
        id={id}
        type="text"
        inputMode="numeric"
        autoComplete="off"
        disabled={disabled}
        value={price}
        onChange={handleChange}
        className={`w-full rounded-12 border bg-bg-card px-4 py-3 font-dana outline-none transition disabled:cursor-not-allowed disabled:opacity-70 focus:border-primary ${
          textWhite ? "text-text-primary" : "text-neutral-700"
        } ${errors[id] ? "border-rose-500" : "border-primary/40"}`}
      />

      {numericPrice > 0 && (
        <p className="mt-2 font-dana text-sm text-zinc-500">
          {numberToWords(numericPrice)} تومان
        </p>
      )}
    </div>
  );
};

export default InputPrice;
