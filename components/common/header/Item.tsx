import { LucideIcon } from "lucide-react";
import Link from "next/link";
import React from "react";
import { Interface } from "readline";
interface ItemProps {
  data: {
    title: string;
    id: number;
    href: string;
    icon: LucideIcon;
  };
}
const Item = ({ data }: ItemProps) => {
  const Icon = data.icon;

  return (
    <li className="text-sm xl:text-base">
      <Link
        href={data.href}
        className="flex items-center gap-2 rounded-xl px-2 py-3 text-secondary transition hover:bg-primary/10 hover:text-primary"
      >
        <Icon size={18} />
        {data.title}
      </Link>
    </li>
  );
};

export default Item;
