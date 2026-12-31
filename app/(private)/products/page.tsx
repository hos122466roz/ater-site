import Head from "@/components/common/head/Head";
import JsonLd from "@/components/common/seo/JsonLd";
import { Api } from "@/config/api";
import { axiosServer } from "@/lib/axios-server";
import { getProducts, productHref } from "@/lib/products";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl, siteUrl } from "@/lib/site";
import React from "react";
import ProductCart from "@/components/common/card/ProductCart";
import Pagination from "@/components/common/pagination/Pagination";
import { ProductsResponseType } from "@/types/Types";
import type { Metadata } from "next";

interface PageProps {
  searchParams: Promise<{
    page?: string;
  }>;
}

const description =
  "خرید عود طبیعی عمان از آتر؛ مجموعه‌ای از عودهای اصیل با رایحه ماندگار و ارسال به سراسر ایران.";

export async function generateMetadata({
  searchParams,
}: PageProps): Promise<Metadata> {
  const params = await searchParams;
  const page = Math.max(Number(params.page) || 1, 1);
  const path = page > 1 ? `/products?page=${page}` : "/products";

  return pageMetadata({
    title: page > 1 ? `محصولات | صفحه ${page}` : "محصولات",
    description,
    path,
    image: "/images/head/product-head.png",
    index: page === 1,
  });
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

  const products = await getProducts().catch(() => response.data.products ?? []);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "محصولات آتر",
    description,
    url: absoluteUrl("/products"),
    inLanguage: "fa-IR",
    isPartOf: { "@type": "WebSite", name: "آتر", url: siteUrl() },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: products.map((product, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: absoluteUrl(productHref(product)),
        name: product.title,
      })),
    },
  };

  return (
    <div>
      <JsonLd data={jsonLd} />
      <Head
        image={"/images/head/product-head.png"}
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
