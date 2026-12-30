import Head from "@/components/common/head/Head";
import { Api } from "@/config/api";
import { axiosServer } from "@/lib/axios-server";
import React from "react";
import imageUrl from "@/public/images/head/ChatGPT Image ۲۳ مرداد ۱۴۰۵، ۱۷_۱۵_۰۶.png";
import ProductCart from "@/components/common/card/ProductCart";
import Pagination from "@/components/common/pagination/Pagination";
import { ProductsResponseType } from "@/types/Types";
import Link from "next/link";

interface PageProps {
  searchParams: Promise<{
    page?: string;
  }>;
}

const Page = async ({ searchParams }: PageProps) => {
  const params = await searchParams;

  const page = Math.max(Number(params.page) || 1, 1);
  const count = 12;

  const axios = await axiosServer();

  const response = await axios.get<ProductsResponseType>(
    Api.product.getProducts,
    {
      params: {
        count,
        page,
      },
    },
  );
  if (response.status !== 200) {
    throw new Error("خطا در دریافت محصولات");
  }

  return (
    <div>
      <Head
        image={imageUrl}
        dec="انتخابی اصیل از عودهای ممتاز عمان؛ با کیفیتی ماندگار و تجربه‌ای متفاوت"
        title="محصولات"
      />

      <div className="container">
        <div className="grid-product">
          {response.data.products.map((item) => (
              <ProductCart key={item.id} data={item} />
          ))}
        </div>

        <Pagination
          totalCount={response.data.totalCount}
          count={count}
          currentPage={page}
        />
      </div>
    </div>
  );
};

export default Page;
