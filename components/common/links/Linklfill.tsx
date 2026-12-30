import { ChevronLeft } from "lucide-react";
import Link from "next/link";

interface LiklfillProps {
  label: string;
  url: string;
  target?: "_self" | "_blank" | "_parent" | "_top";
  classStyle?: string;
}

const Linklfill = ({
  label,
  url,
  target = "_self",
  classStyle,
}: LiklfillProps) => {
  return (
    <Link
      href={url}
      target={target}
      className={`flex group w-full max-w-80 items-center px-4 font-dana gap-x-2
        hover:rounded-none transition-all justify-between py-2 cursor-pointer
        border border-primary text-primary rounded-12
        ${classStyle || ""}`}
    >
      {label}

      <ChevronLeft className="transition-transform duration-300 group-hover:-translate-x-1" />
    </Link>
  );
};

export default Linklfill;
