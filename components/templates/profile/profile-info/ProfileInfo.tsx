"use client";

import SectionHeader from "../SectionHeader";
import { User } from "lucide-react";
import { FieldValues, useForm } from "react-hook-form";
import Input from "@/components/common/inputs/Input";
import { axiosClient } from "@/lib/axios-client.ts";

export default function ProfileInfo() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FieldValues>({
    defaultValues: {
      name: "",
    },
  });

  const onSubmit = async (data: FieldValues) => {
    try {
      const res = await axiosClient.put("/user/profile", data);
      console.log(res.data);
    } catch (error) {
      console.error("Profile update failed:", error);
    }
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        title="اطلاعات حساب"
        description="اطلاعات شخصی خود را مدیریت کنید."
      />

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="rounded-3xl border border-primary/25 bg-bg-card p-5 shadow-none md:p-7"
      >
        <div className="mb-8 flex items-center gap-4">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-primary text-bg-secondary">
            <User size={32} />
          </div>

          <div>
            <h3 className="font-bold text-text-primary">
              اطلاعات شخصی
            </h3>
            <p className="mt-1 text-sm text-text-muted">
              اطلاعات حساب خود را ویرایش کنید.
            </p>
          </div>
        </div>

        <Input
          register={register}
          errors={errors}
          id="name"
          label="نام و نام خانوادگی"
        />

        <div className="mt-6 flex justify-end">
          <button
            type="submit"
            disabled={isSubmitting}
            className="rounded-xl bg-primary px-6 py-3 text-sm font-medium text-bg-secondary transition hover:opacity-90 disabled:opacity-50"
          >
            {isSubmitting ? "در حال ذخیره..." : "ذخیره تغییرات"}
          </button>
        </div>
      </form>
    </div>
  );
}
