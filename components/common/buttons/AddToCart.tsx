"use client";
import { ShoppingCart } from "lucide-react";
import React, { useState } from "react";
import Spinner from "../spinner/Spinner";
import { axiosClient } from "@/lib/axios-client.ts";
import { Api } from "@/config/api";
import { CartType } from "@/types/Types";
import ActionsCartButton from "./ActionsCartButton";
import { useAuthStore } from "@/store/useAuthStore";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { useCartStore } from "@/hooks/useCartStore";
interface AddToCartProps {
  productId: number;
  cart?: CartType;
  showLabel?: boolean;
}
const AddToCart = ({ productId, cart: initialCart, showLabel = false }: AddToCartProps) => {
  //  [loading, setLoading] = useState(false),
  const { cart, loading, addItem, decreaseItem, deleteItem } = useCartStore(),
    //  [quantity, setQuantity] = useState(cart?.quantity || 0),
    cartItem = cart.find((item) => item.product.id === productId),
    quantity = cartItem?.quantity ?? initialCart?.quantity ?? 0,
    router = useRouter(),
    { user } = useAuthStore(),
    addToCartHandler = async () => {
      if (!user) {
        toast.warn("ابتدا وارد حساب کاربری شوید");
        return router.push("/auth");
      }
      try {
        await addItem(productId);
      } catch (error) {
      } finally {
      }
    },
    decreaseCartHandler = async () => {
      try {
        await decreaseItem(productId);
      } catch (error) {
      } finally {
      }
    },
    deleteItemCartHandler = async () => {
      try {
        await deleteItem(productId);
      } catch (error) {
      } finally {
      }
    };
  if (quantity > 0) {
    return (
      <ActionsCartButton
        loading={loading}
        quantity={quantity}
        addToCartHandler={addToCartHandler}
        decreaseCartHandler={decreaseCartHandler}
        deleteItemCartHandler={deleteItemCartHandler}
        // cart={cartItem}
      />
    );
  }
  return (
    <div>
      {loading ? (
        <div className="p-2 border border-primary rounded-12">
          <Spinner size={20} />
        </div>
      ) : (
        <button
          type="button"
          className={
            showLabel
              ? "flex items-center gap-2 rounded-12 bg-primary px-5 py-3 font-dana text-sm text-bg-secondary transition hover:opacity-90"
              : "flex h-11 w-11 items-center justify-center rounded-full border border-secondary/50 bg-bg-primary text-secondary transition hover:border-secondary hover:bg-primary hover:text-bg-primary"
          }
          onClick={addToCartHandler}
        >
          <ShoppingCart size={18} />
          {showLabel ? "افزودن به سبد" : null}
        </button>
      )}
    </div>
  );
};

export default AddToCart;
