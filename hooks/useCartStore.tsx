// store/useCartStore.ts
import { create } from "zustand";
import { Api } from "@/config/api";
import { axiosClient } from "@/lib/axios-client.ts";
import { getAccessToken, getRefreshToken } from "@/lib/auth-session";

export interface CartProduct {
  id: number;
  title?: string;
  name?: string;
  price: number;
  discountPercent: number;
  count: number;
  mainImage?: { id: number; url: string } | null;
}

export interface CartItem {
  id: number;
  productId: number;
  quantity: number;
  finalPrice: number;
  lineTotal: number;
  isAvailable: boolean;
  product: CartProduct;
}

export interface CartSummary {
  totalPrice: number;
  discountAmount: number;
  payableAmount: number;
}

interface CartResponse {
  items: CartItem[];
  summary: CartSummary;
}

interface CartStore {
  cart: CartItem[];
  summary: CartSummary;
  loading: boolean;

  getCart: () => Promise<void>;
  addItem: (productId: number) => Promise<void>;
  decreaseItem: (productId: number) => Promise<void>;
  deleteItem: (productId: number) => Promise<void>;
  clearCart: () => Promise<void>;
}

const emptySummary: CartSummary = {
  totalPrice: 0,
  discountAmount: 0,
  payableAmount: 0,
};

export const useCartStore = create<CartStore>((set, get) => {
  // پیام خطا را interceptor نمایش می‌دهد
  const run = async (action: () => Promise<void>) => {
    set({ loading: true });
    try {
      await action();
    } catch (error) {
      console.error(error);
    } finally {
      set({ loading: false });
    }
  };

  const apply = (data: CartResponse) =>
    set({ cart: data.items ?? [], summary: data.summary ?? emptySummary });

  return {
    cart: [],
    summary: emptySummary,
    loading: false,

    getCart: () =>
      run(async () => {
        if (!getAccessToken() && !getRefreshToken()) {
          set({ cart: [], summary: emptySummary });
          return;
        }

        const res = await axiosClient.get<CartResponse>(Api.cart.root);
        apply(res.data);
      }),

    addItem: (productId) =>
      run(async () => {
        const res = await axiosClient.post<CartResponse>(Api.cart.root, {
          productId,
          quantity: 1,
        });
        apply(res.data);
      }),

    decreaseItem: (productId) =>
      run(async () => {
        const item = get().cart.find((i) => i.productId === productId);
        if (!item) return;

        // اگر تعداد ۱ است، محصول حذف می‌شود
        const res =
          item.quantity > 1
            ? await axiosClient.patch<CartResponse>(Api.cart.item(productId), {
                quantity: item.quantity - 1,
              })
            : await axiosClient.delete<CartResponse>(Api.cart.item(productId));

        apply(res.data);
      }),

    deleteItem: (productId) =>
      run(async () => {
        const res = await axiosClient.delete<CartResponse>(
          Api.cart.item(productId),
        );
        apply(res.data);
      }),

    clearCart: () =>
      run(async () => {
        await axiosClient.delete(Api.cart.root);
        set({ cart: [], summary: emptySummary });
      }),
  };
});
