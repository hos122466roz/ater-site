"use client";

import { useDeleteModal } from "@/hooks/useDeleteModal";
import Modal from "../Modals";
import { useState } from "react";
import { axiosClient } from "@/lib/axios-client.ts";
import toast from "react-hot-toast";

const DeleteModal = () => {
  const { isOpen, itemName, closeDeleteModal, api, getData } = useDeleteModal(),
   [loading, setLoading] = useState(false),
   handleDelete = async () => {
    if (!api) {
      return toast.error("شناسه معتبر نیست!");
    }
    setLoading(true);
    try {
      const res = await axiosClient.delete(api);
      if (res.status == 200) {
        if (getData) {
          getData();
          closeDeleteModal()
        }
      }
    } catch (error) {
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={closeDeleteModal}
      onSubmit={handleDelete}
      actionLabel={loading ? "در حال حذف..." : "بله، حذف کن"}
      disabled={loading}
      secondaryAction={closeDeleteModal}
      secondaryActionLabel="انصراف"
      title="حذف آیتم"
      body={
        <div className="text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-50">
            <span className="text-2xl font-bold text-red-500">!</span>
          </div>

          <h3 className="mb-2 text-base font-semibold text-gray-800">
            آیا مطمئن هستید؟
          </h3>

          {itemName && (
            <p className="mb-2 text-sm font-semibold text-gray-900">
              «{itemName}»
            </p>
          )}

          <p className="text-sm leading-6 text-gray-500">
            این عملیات قابل بازگشت نیست و اطلاعات این مورد برای همیشه حذف خواهد
            شد.
          </p>
        </div>
      }
    />
  );
};

export default DeleteModal;
