import React from "react";
import {
  FieldErrors,
  FieldValues,
  Path,
  UseFormRegister,
} from "react-hook-form";

interface TextAreaProps<T extends FieldValues> {
  id: Path<T>;
  label: string;
  disabled?: boolean;
  textWhite?: boolean;
  required?: boolean;
  register: UseFormRegister<T>;
  errors: FieldErrors<T>;
}

const TextArea = <T extends FieldValues>({
  id,
  label,
  disabled,
  register,
  required,
  errors,
  textWhite = true,
}: TextAreaProps<T>) => {
  const message = errors[id]?.message;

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

      <textarea
        id={id}
        rows={4}
        autoComplete="off"
        disabled={disabled}
        {...register(id, { required })}
        className={`w-full resize-y rounded-12 border bg-bg-card px-4 py-3 font-dana leading-7 outline-none transition focus:border-primary disabled:cursor-not-allowed disabled:opacity-70 ${
          textWhite ? "text-text-primary" : "text-neutral-700"
        } ${errors[id] ? "border-rose-500" : "border-primary/40"}`}
      />

      {typeof message === "string" ? (
        <p className="mt-1.5 font-dana text-xs text-rose-500">{message}</p>
      ) : null}
    </div>
  );
};

export default TextArea;
