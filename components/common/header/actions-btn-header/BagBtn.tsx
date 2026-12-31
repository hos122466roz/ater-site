"use client";

import { Api } from "@/config/api";
import { axiosClient } from "@/lib/axios-client.ts";
import { useAuthStore } from "@/store/useAuthStore";
import { Minus, Plus, ShoppingBag, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import AddToCart from "../../buttons/AddToCart";
import { useCartStore } from "@/hooks/useCartStore";
import { useRouter } from "next/navigation";
import Spinner from "../../spinner/Spinner";

interface CartProduct {
  _id: string;
  title: string;
  price: number;
  cover?: {
    url?: string;
    filename?: string;
  };
}

interface CartItem {
  product: CartProduct;
  quantity: number;
}

const BagBtn = () => {
  const { user } = useAuthStore(),
    { cart, getCart, decreaseItem, deleteItem } = useCartStore(),
    router = useRouter(),
    [cartData, setCartData] = useState<CartItem[]>([]),
    [open, setOpen] = useState(false),
    [loading, setLoading] = useState(false),
    totalPrice = cart.reduce((total, item) => {
      return total + item.product.price * item.quantity;
    }, 0),
    totalQuantity = cart.length;

  useEffect(() => {
    if (user) {
      getCart();
    } else {
      setCartData([]);
    }
  }, [user]);

  if (!user) return null;

  return (
    <div
      className="relative"
      onMouseEnter={() => {
        setOpen(true);
        getCart();
      }}
      onMouseLeave={() => setOpen(false)}
    >
      {/* Bag Button */}

      <button
        type="button"
        className="relative flex h-11 w-11 cursor-pointer items-center justify-center rounded-full transition hover:bg-gray-100"
      >
        <ShoppingBag size={22} />

        {/* تعداد محصولات */}
        {totalQuantity > 0 && (
          <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[10px] text-white">
            {totalQuantity}
          </span>
        )}
      </button>

      {/* Dropdown */}

      {open && (
        <div
          className="absolute
         left-0 top-full z-50 
          w-[min(20rem,calc(100vw-1.5rem))] overflow-hidden 
          rounded-12
          rounded-16 border border-secondary/30
           bg-bg-primary p-2 shadow-lg"
        >
          {/* Header */}

          <div className="mb-2 flex items-center justify-between border-b border-secondary/30 px-3 py-3">
            <div className="flex items-center gap-2">
              <ShoppingBag size={19} />

              <span className="text-sm font-semibold">سبد خرید</span>
            </div>

            <span className="text-xs text-gray-500">{totalQuantity} کالا</span>
          </div>

          {/* Loading */}

          {loading && (
            <div className="flex flex-col items-center justify-center gap-3 py-8">
              <Spinner size={36} />
              <span className="text-sm text-gray-500">
                در حال دریافت سبد خرید...
              </span>
            </div>
          )}

          {/* Empty */}

          {!loading && cart.length === 0 && (
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <ShoppingBag size={40} className="mb-3 text-gray-300" />

              <p className="text-sm font-medium text-gray-600">
                سبد خرید شما خالی است
              </p>

              <p className="mt-1 text-xs text-gray-400">
                هنوز محصولی به سبد خرید اضافه نکرده‌اید
              </p>
            </div>
          )}

          {/* Products */}

          {!loading && cart.length > 0 && (
            <>
              <div className="max-h-80 overflow-y-auto">
                {cart.map((item) => {
                  const imageUrl = item.product.mainImage?.url;

                  return (
                    <div
                      key={item.product.id}
                      className="flex gap-3 rounded-12 p-3 transition hover:bg-gray-50/10"
                    >
                      {/* Image */}

                      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-10 bg-gray-100">
                        {imageUrl ? (
                          <Image
                            src={`${process.env.NEXT_PUBLIC_API_URL}${imageUrl}`}
                            alt={item.product.title ?? "تصویر محصول"}
                            fill
                            className="object-cover"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center">
                            <ShoppingBag size={20} className="text-gray-300" />
                          </div>
                        )}
                      </div>

                      {/* Product info */}

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium">
                          {item.product.title}
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          {item.product.price.toLocaleString("fa-IR")} تومان
                        </p>
                        {/* Quantity */}
                        <div className="my-3">
                          <AddToCart
                            productId={item?.product.id}
                            cart={{ quantity: item.quantity }}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Footer */}

              <div className="mt-2 border-t border-secondary/30 pt-3">
                <div className="flex items-center justify-between px-3">
                  <span className="text-sm text-gray-500">مبلغ کل</span>

                  <span className="text-sm font-bold">
                    {totalPrice.toLocaleString("fa-IR")} تومان
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => router.push("/checkout")}
                  className="mt-3 flex w-full items-center justify-center rounded-12 bg-primary px-4 py-3 text-sm font-medium text-white transition hover:opacity-90"
                >
                  مشاهده سبد خرید
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default BagBtn;
