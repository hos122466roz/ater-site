import { cache } from "react";
import axios from "axios";
import { Api } from "@/config/api";

const publicApi = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  headers: { "Content-Type": "application/json" },
});

export type SeoProduct = {
  id: number;
  title: string;
  description?: string;
  content?: string;
  price?: number;
  discountPercent?: number;
  isActive?: boolean;
  createdAt?: string;
  updatedAt?: string;
  mainImage?: { id: number; url: string } | null;
  cover?: { url?: string } | null;
  category?: { name?: string } | null;
};

type ProductsResponse = {
  products?: SeoProduct[];
};

type ProductResponse = {
  product?: SeoProduct;
};

function isPublicProduct(product: SeoProduct) {
  return product.isActive !== false;
}

export function productHref(product: Pick<SeoProduct, "id">) {
  return `/products/${product.id}`;
}

export function productImage(product: SeoProduct) {
  return product.mainImage?.url || product.cover?.url || "";
}

export async function getProducts() {
  const { data } = await publicApi.get<ProductsResponse>(Api.product.getProducts);
  return (data.products ?? []).filter(isPublicProduct);
}

export const getProductById = cache(async (rawId: string) => {
  const id = Number(rawId);
  if (!Number.isInteger(id) || id < 1) return null;

  try {
    const { data } = await publicApi.get<ProductResponse>(
      `${Api.product.getProduct}/${id}`,
    );
    const product = data.product;
    if (!product || !isPublicProduct(product)) return null;
    return product;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 404) {
      return null;
    }
    throw error;
  }
});
