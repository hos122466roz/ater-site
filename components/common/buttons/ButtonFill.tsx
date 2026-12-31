import { ChevronLeft, LucideIcon } from "lucide-react";
import Spinner from "../spinner/Spinner";
interface ButtonFiilProps {
  clicked?: () => void;
  label: string;
  Icon?: LucideIcon;
  type?: "button" | "submit" | "reset";
  classStyle?: string;
  disabled?: boolean;
  isLoading?: boolean;
  form?:string
}
const ButtonFill = ({
  clicked,
  label,
  Icon,
  type = "button",
  classStyle,
  disabled,
  form,
  isLoading=false,
}: ButtonFiilProps) => {
  return (
    <button
    form={form}
      disabled={disabled || isLoading}
      className={` disabled:cursor-not-allowed disabled:opacity-60 ${classStyle && classStyle} flex group  w-full max-w-80 tiems-center px-4 font-dana gap-x-2 hover:rounded-none
       transition-all ${isLoading ? " justify-center" : " justify-between"} py-4 cursor-pointer  border border-primary text-primary rounded-12`}
      onClick={clicked}
      type={type}
    >
      {isLoading ? (
        <Spinner size={22} />
      ) : (
        <>
          {" "}
          {label}
          {Icon ? <Icon /> :  <ChevronLeft />}
        
        </>
      )}
    </button>
  );
};

export default ButtonFill;
