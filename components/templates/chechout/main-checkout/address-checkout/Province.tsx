import CustomSelect, { CustomSelectProps } from '@/components/common/inputs/CustomSelect';
import { axiosClient } from '@/lib/axios-client.ts';
import React, { useEffect, useState } from 'react';
import iranCities from "@/data/iran-cities.json";

import { Control, FieldErrors, FieldValues } from 'react-hook-form';
// const provinces = [
//   {
//     id: 1,
//     label: "تهران",
//   },
//   {
//     id: 2,
//     label: "اصفهان",
//   },
//   {
//     id: 3,
//     label: "فارس",
//   },
// ];

interface ProvinceProps {
  control: Control<FieldValues>;
  errors: FieldErrors;
}
const Province = ({ control, errors }: ProvinceProps) => {
  
const provinces = iranCities
  .filter((item) => item.type === "province")
  .map((province) => ({
    id: province.id,
    label: province.name,
  }));

  return (
    <div>
      <CustomSelect
        id="provinceId"
        label="استان"
        options={provinces}
        control={control}
        errors={errors}
        required
      />
    </div>
  );
};

export default Province;
