"use client";

import { Api } from "@/config/api";
import { axiosClient } from "@/lib/axios-client.ts";
import { axiosFile } from "@/lib/axios-file";
import { useState } from "react";

interface UploadedImage {
  id: string;
  filename: string;
  url: string;
}

const useImageUpload = () => {
  const [isUploading, setIsUploading] = useState(false);
  const [images, setImages] = useState<UploadedImage[]>([]);
  const [error, setError] = useState<string | null>(null);

  const uploadImage = async (file: File) => {
    try {
      setIsUploading(true);
      setError(null);

      const formData = new FormData();
      formData.append("image", file);

      const response = await axiosFile.post(Api.images.upload, formData);

      const uploadedImage = response.data.image;

      setImages((prev) => [...prev, uploadedImage]);

      return uploadedImage;
    } catch (error: any) {
      const message = error?.response?.data?.message || "خطا در آپلود تصویر";

      setError(message);

      throw error;
    } finally {
      setIsUploading(false);
    }
  };

  const removeImage = async (imageId: string) => {
    try {
      setError(null);

      // حذف از بک‌اند
      const res = await axiosClient.delete(`${Api.images.delete}/${imageId}`);
      if (res.status === 200) {
        setImages((prev) => prev.filter((image) => image.id !== imageId));
      }
      // حذف از state
    } catch (error: any) {
      const message = error?.response?.data?.message || "خطا در حذف تصویر";

      setError(message);
    }
  };

  return {
    uploadImage,
    removeImage,
    images,
    imageIds: images.map((image) => image.id),
    isUploading,
    error,
  };
};

export default useImageUpload;
