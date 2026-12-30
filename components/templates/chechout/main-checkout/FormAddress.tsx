import CustomSelect from "@/components/common/inputs/CustomSelect";
import Input from "@/components/common/inputs/Input";
import React from "react";
import { FieldValues, useForm } from "react-hook-form";
import Province from "./address-checkout/Province";
import TextArea from "@/components/common/inputs/TextArea";
import City from "./address-checkout/City";

interface FormAddressProps {
  onSubmit: (data: FieldValues) => void;
}
const FormAddress = ({ onSubmit }: FormAddressProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    control,
    watch,
  } = useForm<FieldValues>({
    defaultValues: {
      fullName: "",
      phoneNumber: "",
      province: "",
      city: "",
      address: "",
      postalCode: "",
      description: "",
    },
  });
  return (
    <div className="border-secondary  rounded-12   py-4  px-6 border">
      <div className="pb-4 mb-4">
        <strong className="text-primary text-xl  flex gap-1">
          مشخصات آدرس{" "}
        </strong>
      </div>
      <form
        id="address-form"
        onSubmit={handleSubmit(onSubmit)} // ← این خط رو اضافه کنید
        className="grid grid-cols-2 gap-4"
      >
        <Input
          register={register}
          id="fullName"
          errors={errors}
          required
          label="نام و نام خانوادگی"
        />
        <Input
          register={register}
          id="phoneNumber"
          errors={errors}
          required
          label="شماره تماس"
        />
        <Input
          register={register}
          id="postalCode"
          errors={errors}
          required
          label="کد پستی"
        />
        <div>
          <TextArea
            register={register}
            errors={errors}
            id="description"
            required
            label="توضیحات"
          />
        </div>
        <Province errors={errors} control={control} />

        <City control={control} errors={errors} />
        <div className="col-span-2">
          <TextArea
            register={register}
            errors={errors}
            id="address"
            required
            label="آدرس"
          />
        </div>
      </form>
    </div>
  );
};

export default FormAddress;
