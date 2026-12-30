import { Api } from "@/config/api";
import { axiosServer } from "@/lib/axios-server";
import { notFound } from "next/navigation";
import axios from "axios";
import ProductDetails from "@/components/templates/products/product-details/ProductDetails";

interface PageProps {
  params: Promise<{
    productId: string;
  }>;
}

const Page = async ({ params }: PageProps) => {
  const { productId } = await params;
  const api = await axiosServer();

  try {
    const { data } = await api.get(`${Api.product.getProduct}/${productId}`);
    if (!data.product) notFound();

    return <ProductDetails product={data.product} cart={data?.cart}/>;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 404) {
      notFound();
    }

    throw error;
  }
};

export default Page;
