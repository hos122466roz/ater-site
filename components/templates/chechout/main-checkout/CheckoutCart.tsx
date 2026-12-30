import AddToCart from "@/components/common/buttons/AddToCart";
import { CartItem, useCartStore } from "@/hooks/useCartStore";
import { ShoppingBag } from "lucide-react";
import Image from "next/image";
import React from "react";

const CheckoutCart = () => {
  const { cart } = useCartStore();
  if (cart?.length == 0) {
    return (
      <div>
        <span>سبد خرید خالی می باشد@</span>
      </div>
    );
  }

  return (
    <div className="border-secondary  rounded-12  overflow-hidden py-4  px-6 border">
      <div className="pb-4 mb-4">
        <strong className="text-primary text-xl  flex gap-1">
          سبد خرید
          <span className="text-[12px]">{cart?.length} کالا</span>
        </strong>
      </div>
      <div
        className="space-y-4
divide-y-1 divide-secondary/20"
      >
        {cart?.map((item: CartItem) => {
          const finalPrice = item?.product?.price * item.quantity;
          return (
            <div key={item.product.id} className="flex pb-4 text-primary">
              <div className=" relative rounded-xl overflow-hidden  size-30">
                {item.product.mainImage?.url ? (
                  <Image
                    src={
                      process.env.NEXT_PUBLIC_API_URL +
                      item.product.mainImage.url
                    }
                    alt={item.product.title??'تضویر محصول'}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center">
                    <ShoppingBag size={20} className="text-gray-300" />
                  </div>
                )}{" "}
              </div>
              <div className="grow flex flex-col justify-between p-4 ">
                <div className="flex justify-between font-dana  items-center ">
                  <p className="text-[17px]">{item?.product?.title}</p>
                  <strong>{finalPrice.toLocaleString()} تومان</strong>
                </div>
                <div className="mr-auto">
                  <AddToCart productId={item?.product?.id} />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CheckoutCart;
