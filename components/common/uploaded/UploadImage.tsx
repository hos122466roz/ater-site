"use client";

import useImageUpload from "@/hooks/useImageUpload";
import { Upload, X } from "lucide-react";
import { useEffect, useRef } from "react";
interface UploadImageProps {
  onChange?: (imageIds: string[]) => void;
  isOneImage: boolean;
}
const UploadImage = ({ onChange, isOneImage }: UploadImageProps) => {
  const { uploadImage, images, imageIds, removeImage, isUploading } =
    useImageUpload();

  const inputRef = useRef<HTMLInputElement>(null);
  const disabled = isOneImage && imageIds?.length === 1;

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    try {
      const result = await uploadImage(file);

     
    } catch (error) {
    }

    // اگر کاربر دوباره همان عکس را انتخاب کرد
    e.target.value = "";
  };
  useEffect(() => {
    onChange?.(imageIds);
  }, [imageIds, onChange]);

  const handleUploadClick = () => {
    if (disabled) return;

    inputRef.current?.click();
  };

  return (
    <div>
      <input
        type="file"
        accept="image/*"
        ref={inputRef}
        className="hidden"
        onChange={handleImageChange}
      />

      <div className="flex flex-wrap gap-3">
        {/* دکمه آپلود */}
        <button
          type="button"
          onClick={handleUploadClick}
          disabled={isUploading || disabled}
          className="flex h-22 w-22 
           cursor-pointer flex-col
            items-center justify-center
             rounded-lg border border-gray-300 p-2
              hover:bg-gray-100
               disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Upload size={22} />

          <span className="font-dana text-[14px]">
            {isUploading ? "در حال آپلود..." : "آپلود عکس"}
          </span>
        </button>

        {/* نمایش تمام عکس‌ها */}
        {images.map((image) => (
          <div
            key={image.id}
            className="relative h-22 w-22 overflow-hidden rounded-lg border"
          >
            <img
              src={`http://localhost:8080${image.url}`}
              alt={image.filename}
              className="h-full w-full object-cover"
            />

            <button
              type="button"
              onClick={() => removeImage(image.id)}
              className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-black/70 text-white transition hover:bg-red-500"
            >
              <X size={14} />
            </button>
          </div>
        ))}
      </div>

      {/*<div className="mt-4 space-y-2">
        {images.map((image) => (
          <div key={image.id} className="rounded-md bg-gray-100 p-2 text-sm">
          <p>
              <span className="font-bold">ID:</span> {image.id}
            </p> 

           <p>
              <span className="font-bold">URL:</span> {image.url}
            </p> 
          </div>
        ))}
      </div> */}

      {isUploading && <p className="mt-2 text-sm">در حال آپلود...</p>}
    </div>
  );
};

export default UploadImage;
