"use client";

import React from "react";
import Select from "react-select";
import { Control, Controller, FieldErrors, FieldValues } from "react-hook-form";

interface SelectOption {
  id: string | number;
  label: string;
}

export interface CustomSelectProps {
  id: string;
  label: string;
  options: SelectOption[];
  control: Control<FieldValues>;
  errors: FieldErrors;
  disabled?: boolean;
  required?: boolean;
  textWhite?: boolean;
}

const CustomSelect: React.FC<CustomSelectProps> = ({
  id,
  label,
  options,
  control,
  errors,
  disabled = false,
  required = false,
  textWhite = true,
}) => {
  const hasError = !!errors[id];

  const selectOptions = options.map((item) => ({
    value: item.id,
    label: item.label,
  }));

  return (
    <div className="w-full relative">
      <Controller
        name={id}
        control={control}
        rules={{
          required: required ? `${label} الزامی است` : false,
        }}
        render={({ field }) => {
          const hasValue =
            field.value !== undefined &&
            field.value !== null &&
            field.value !== "";

          return (
            <>
              <Select
                {...field}
                options={selectOptions}
                isDisabled={disabled}
                isRtl
                isSearchable
                placeholder=""
                value={
                  selectOptions.find(
                    (option) => option.value === field.value,
                  ) || null
                }
                onChange={(option) => {
                  field.onChange(option?.value ?? "");
                }}
                classNamePrefix="custom-select"
                styles={{
                  control: (base, state) => ({
                    ...base,
                    minHeight: "52px",
                    height: "52px",
                    borderRadius: "12px",
                    borderWidth: "2px",
                    borderColor: hasError
                      ? "#f43f5e"
                      : state.isFocused
                        ? "var(--color-primary)"
                        : "#52525c",
                    backgroundColor: "transparent",
                    boxShadow: "none",
                    cursor: disabled ? "not-allowed" : "pointer",
                    transition: "all 150ms",
                    color: textWhite ? "#fff" : "#404040",
                    "&:hover": {
                      borderColor: hasError
                        ? "#f43f5e"
                        : "var(--color-primary)",
                    },
                  }),

                  valueContainer: (base) => ({
                    ...base,
                    padding: "8px 16px",
                    paddingTop: "12px",
                  }),

                  singleValue: (base) => ({
                    ...base,
                    color: textWhite ? "#fff" : "red",
                    fontWeight: 300,
                    fontFamily: "Dana",
                  }),

                  input: (base) => ({
                    ...base,
                    color: textWhite ? "#fff" : "#404040",
                    fontFamily: "Dana",
                  }),

                  placeholder: (base) => ({
                    ...base,
                    color: "transparent",
                  }),

                  menu: (base) => ({
                    ...base,
                    zIndex: 9999,
                    borderRadius: "12px",
                    overflow: "hidden",
                    fontFamily: "Dana",
                  }),

                  option: (base, state) => ({
                    ...base,
                    textAlign: "right",
                    cursor: "pointer",
                    fontFamily: "Dana",
                    backgroundColor: state.isSelected
                      ? "var(--color-primary)"
                      : state.isFocused
                        ? "var(--color-secendry)"
                        : "white",
                    color: state.isSelected ? "white" : "#404040",
                    "&:active": {
                      backgroundColor: state.isSelected
                        ? "var(--color-primary)"
                        : "var(--secondary)",
                      color: state.isSelected ? "white" : "#404040",
                    },
                  }),

                  indicatorSeparator: () => ({
                    display: "none",
                  }),

                  dropdownIndicator: (base) => ({
                    ...base,
                    color: textWhite ? "#a1a1aa" : "#71717a",
                  }),
                }}
              />

              <label
                htmlFor={id}
                className={`
                  absolute
                  right-4
                  z-10
                  px-1
                  font-dana
                  pointer-events-none
                  transition-all
                  duration-150

                  ${
                    hasValue
                      ? "top-1 text-xs right-9"
                      : "top-1/2 -translate-y-1/2 text-md bg-transparent"
                  }

                  ${
                    hasError
                      ? "text-rose-500"
                      : textWhite
                        ? "text-zinc-400"
                        : "text-zinc-500"
                  }
                `}
              >
                {label}
              </label>
            </>
          );
        }}
      />
    </div>
  );
};

export default CustomSelect;
