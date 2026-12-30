"use client";

import { useForm } from "react-hook-form";
import Modal from "../Modals";
import { Api } from "@/config/api";
import Input from "@/components/common/inputs/Input";
import TextArea from "@/components/common/inputs/TextArea";
import { axiosClient } from "@/lib/axios-client.ts";

interface AddOrUpdateCategoryModalProps {
  onClose: () => void;
  isOpen: boolean;
}

interface FormValues {
  name: string;
  description: string;
}

const AddOrUpdateCategoryModal = ({
  onClose,
  isOpen,
}: AddOrUpdateCategoryModalProps) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      name: "",
      description: "",
    },
  });

  const onSubmit = async (data: FormValues) => {
    try {
      const res = await axiosClient.post(Api.category.addCategory, data);

      if (res.status === 200) {
        onClose();
        reset();
      }
    } catch (error) {
      console.error("Category creation failed:", error);
    }
  };

  const body = (
    <div className="flex flex-col gap-5">
      <form className="space-y-5 *:!text-red-200">
        <Input
          register={register}
          errors={errors}
          id="name"
          label="نام"
          textWhite={false}
        />

        <TextArea
          register={register}
          errors={errors}
          id="description"
          label="توضیحات"
          textWhite={false}
        />
      </form>
    </div>
  );

  return (
    <Modal
      actionLabel="ثبت"
      onSubmit={handleSubmit(onSubmit)}
      body={body}
      isOpen={isOpen}
      title="افزودن دسته‌بندی"
      onClose={onClose}
    />
  );
};

export default AddOrUpdateCategoryModal;
