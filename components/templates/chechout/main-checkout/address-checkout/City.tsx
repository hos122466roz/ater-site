"use client";

import CustomSelect from "@/components/common/inputs/CustomSelect";
import iranCities from "@/data/iran-cities.json";
import { Control, FieldErrors, FieldValues, useWatch } from "react-hook-form";

interface CityProps {
  control: Control<FieldValues>;
  errors: FieldErrors;
}
interface City {
  id: number;
  label: string;
}

const City = ({ control, errors }: CityProps) => {
  const provinceId = useWatch({
    control,
    name: "provinceId",
  }),

   selectedProvince = iranCities.find(
    (province) => province.id === Number(provinceId),
  ),

 
   cities = iranCities
    .filter(
      (item) => item.type === "city" && item.province_id === Number(provinceId),
    )
    .map((city) => ({
      id: city.id,
      label: city.name,
    }));

  return (
    <CustomSelect
      id="cityId"
      label="شهر"
      options={cities}
      control={control}
      errors={errors}
      required
      disabled={!provinceId}
    />
  );
};

export default City;
