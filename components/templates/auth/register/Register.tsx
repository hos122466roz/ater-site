"use client";
import ButtonFill from "@/components/common/buttons/ButtonFill";
import Input from "@/components/common/inputs/Input";
import Logo from "@/components/common/logo/Logo";
import { axiosClient } from "@/lib/axios-client.ts";
import React, { useEffect, useState } from "react";
import { FieldValues, SubmitHandler, useForm } from "react-hook-form";
import OtpInput from "./OtpInput";
import { Api } from "@/config/api";
import { toast } from "react-toastify";
import axios from "axios";
import Link from "next/link";
enum STEPS {
  phone = 0,
  ENTERCODE = 1,
  INFO = 2,
}
const Register = () => {
  const [step, setStep] = useState(STEPS.phone),
    [loading, setLoadig] = useState(false),
    {
      register,
      handleSubmit,
      formState: { errors },
      watch,
    } = useForm<FieldValues>({
      defaultValues: {
        phone: "",
      },
    }),
    phone = watch("phone"),
    onSubmit: SubmitHandler<FieldValues> = async (data) => {
      setLoadig(true);
      try {
        const res = await axiosClient.post(Api.auth.sendOtp, data);
        if (res.status === 200) {
          setStep(STEPS.ENTERCODE);
        }
      } catch (error) {
      } finally {
        setLoadig(false);
      }
    },
    onBack = () => {
      if (step === STEPS.phone) register;
      setStep((prev) => prev - 1);
    };
  return (
    <div
      className="w-100  flex flex-col gap-y-4 items-center rounded-12 border
     border-primary router text-center py-8 px-4 backdrop-blur-2xl bg-bg-surface"
    >
      <Logo />
      <h1 className="text-primary text-xl font-dana">ورود | ثبت‌نام </h1>
      {step === STEPS.phone && (
        <form
          className="mt-10 w-full space-y-20"
          onSubmit={handleSubmit(onSubmit)}
        >
          <Input
            required
            register={register}
            label="شماره تماس"
            errors={errors}
            id="phone"
          />
          <div className="space-y-3">
            <ButtonFill
              type="submit"
              label="ارسال کد"
              isLoading={loading}
              classStyle="!max-w-full"
            />
            <Link
              href={"/"}
              className="text-primary border-b pb-2 border-dashed"
            >
              صفحه اصلی
            </Link>
          </div>
        </form>
      )}
      {step === STEPS.ENTERCODE && (
        <OtpInput onBack={onBack} phone={phone} />
      )}
    </div>
  );
};

export default Register;
