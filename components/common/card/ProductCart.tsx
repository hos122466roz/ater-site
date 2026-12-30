import { ProductType } from "@/types/Types";
import Image from "next/image";
import Link from "next/link";
import AddToCart from "../buttons/AddToCart";

interface ProductCartProps {
  data: ProductType;
}

const ProductCart = ({ data }: ProductCartProps) => {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-24 border border-primary/15 bg-bg-card transition duration-300 hover:border-primary/45">
      <Link
        href={`/products/${data?.id}`}
        className="relative block h-72 overflow-hidden"
      >
        <Image
          src={`${process.env.NEXT_PUBLIC_API_URL}${data?.mainImage?.url}`}
          alt={data.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg-card via-bg-card/10 to-transparent [[data-theme=light]_&]:hidden" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-10 bg-gradient-to-t from-bg-card/75 to-transparent [[data-theme=light]_&]:block" />
      </Link>

      <div className="flex flex-1 flex-col items-center gap-3 px-5 pb-6 pt-4 text-center">
        <h3 className="font-morabba-medium text-xl text-text-primary">
          {data?.title}
        </h3>
        <p className="font-dana-demibold text-lg text-secondary">
          {data?.price.toLocaleString()} تومان
        </p>
        <div className="mt-auto pt-1">
          <AddToCart productId={data.id} cart={data.cart} />
        </div>
      </div>
    </article>
  );
};

export default ProductCart;
