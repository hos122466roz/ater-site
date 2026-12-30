"use client";

import ButtonFill from "@/components/common/buttons/ButtonFill";
import { Api } from "@/config/api";
import { axiosClient } from "@/lib/axios-client.ts";
import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import React, { useRef, useState } from "react";
import { saveSession } from "@/lib/auth-session";

interface OtpInputProps {
  phone: string;
  onBack: () => void;
}

export default function OtpInput({ phone, onBack }: OtpInputProps) {
  const [otp, setOtp] = useState<string[]>(Array(6).fill("")),
    inputRefs = useRef<(HTMLInputElement | null)[]>([]),
    [disabled, setDisabled] = useState(false),
    [loading, setLoadig] = useState(false),
    router = useRouter(),
    [code, setCode] = useState(""),
    handleChange = (value: string, index: number) => {
      // فقط عدد
      const number = value.replace(/\D/g, "");

      if (!number) return;

      const newOtp = [...otp];
      newOtp[index] = number.slice(-1);

      setOtp(newOtp);
      if (newOtp.every((item) => item !== "")) {
        const code = newOtp.join("");

        setCode(code);
        setDisabled(false);
        return;
      }
      // رفتن به input بعدی
      if (index < 5) {
        inputRefs.current[index + 1]?.focus();
      }
    },
    handleKeyDown = (
      e: React.KeyboardEvent<HTMLInputElement>,
      index: number,
    ) => {
      if (e.key === "Backspace") {
        e.preventDefault();

        const newOtp = [...otp];

        // اگر این input مقدار دارد، اول پاکش کن
        if (newOtp[index]) {
          newOtp[index] = "";
          setOtp(newOtp);
          return;
        }

        // اگر خالی است، برو قبلی و مقدار قبلی را پاک کن
        if (index > 0) {
          newOtp[index - 1] = "";
          setOtp(newOtp);

          inputRefs.current[index - 1]?.focus();
        }

        return;
      }

      // فلش چپ
      if (e.key === "ArrowLeft" && index > 0) {
        inputRefs.current[index - 1]?.focus();
      }

      // فلش راست
      if (e.key === "ArrowRight" && index < 5) {
        inputRefs.current[index + 1]?.focus();
      }
    },
    handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
      e.preventDefault();

      const pasted = e.clipboardData
        .getData("text")
        .replace(/\D/g, "")
        .slice(0, 6);

      if (!pasted) return;

      const newOtp = Array(6).fill("");

      pasted.split("").forEach((char, index) => {
        newOtp[index] = char;
      });

      setOtp(newOtp);

      // فوکوس روی آخرین input پرشده
      const nextIndex = Math.min(pasted.length, 5);
      inputRefs.current[nextIndex]?.focus();
    },
    sendCode = async (phone: string, code: string) => {
      setLoadig(true);
      try {
        const res = await axiosClient.post(Api.auth.verifyOtp, {
          code,
          phone,
        });

        if (res.status === 200) {
          const { token, refreshToken, user } = res.data?.data;

          saveSession({ token, refreshToken, user });
          router.push("/");
        }
      } catch (error) {

      } finally {
        setLoadig(false);
      }
    };
  return (
    <div className="mt-8">
      <div className="text-right mb-10 space-y-2">
        <h6 className="text-xl text-primary font-dana font-bold">
          کد تایید را وارد کنید{" "}
        </h6>
        <p className=" text-secondary grow">
          کد به شماره {phone} ارسال شد{" "}
        </p>
      </div>
      <div className="flex items-center justify-center gap-3" dir="ltr">
        {otp.map((value, index) => (
          <input
            key={index}
            ref={(el) => {
              inputRefs.current[index] = el;
            }}
            value={value}
            onChange={(e) => handleChange(e.target.value, index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            onPaste={handlePaste}
            inputMode="numeric"
            maxLength={1}
            className="
            w-12 h-14
            rounded-12
            border border-primary
            text-center text-xl font-bold
            outline-none
            text-white
            focus:border-primary
            focus:ring-2 focus:ring-primary/20
          "
          />
        ))}
      </div>
      <div className=" flex items-center justify-end">
        <button
          onClick={onBack}
          className="my-6  border-b border-dashed  cursor-pointer transition-all hover:gap-x-8 text-secondary flex items-center justify-center gap-x-3"
        >
          <ArrowRight />
          اصلاح شماره
        </button>
      </div>
      <ButtonFill
        clicked={() => sendCode(phone, code)}
        disabled={disabled}
        isLoading={loading}
        type="submit"
        label=" ورود"
        classStyle="!max-w-full"
      />
    </div>
  );
}
