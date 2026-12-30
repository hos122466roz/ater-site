import { CartType } from "@/types/Types";
import { Minus, Plus, Trash } from "lucide-react";
import React from "react";
import Spinner from "../spinner/Spinner";
interface ActionsCartButtonProps {
  // cart: CartType;
  quantity: number;
  addToCartHandler: () => void;
  decreaseCartHandler: () => void;
  deleteItemCartHandler: () => void;
  loading: boolean;
}
const ActionsCartButton = ({
  // cart,
  addToCartHandler,
  decreaseCartHandler,
  deleteItemCartHandler,
  quantity,
  loading,
}: ActionsCartButtonProps) => {
  return (
    <div className="flex items-center gap-x-2">
      <div
        onClick={addToCartHandler}
        className="flex size-8 cursor-pointer items-center justify-center border border-primary rounded-12"
      >
        <Plus size={20} />
      </div>
      <div className="size-8  flex justify-center flex items-center justify-center  ">
        {loading ? <Spinner size={18} /> : quantity}
      </div>
      {quantity > 1 ? (
        <div
          onClick={decreaseCartHandler}
          className="size-8 cursor-pointer  justify-center items-center flex border border-primary rounded-12"
        >
          <Minus size={20} />
        </div>
      ) : (
        <div
          onClick={deleteItemCartHandler}
          className="size-8 cursor-pointer  justify-center items-center flex border border-primary rounded-12"
        >
          <Trash size={20} />
        </div>
      )}
    </div>
  );
};

export default ActionsCartButton;
