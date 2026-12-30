import ProductCart from "@/components/common/card/ProductCart";
import TitlePage from "@/components/common/title/TitlePage";
import { Api } from "@/config/api";
import { axiosServer } from "@/lib/axios-server";
import { ProductsResponseType } from "@/types/Types";
import Link from "next/link";

const ProductsPage = async () => {
  const axios = await axiosServer();

  const response = await axios.get<ProductsResponseType>(
    Api.product.getProducts,
    {
      params: {
        count: 4,
        page: 1,
      },
    },
  );

  const products = response.data.products ?? [];
console.log('response',response);
  return (
    <section className="container">
      <TitlePage
        title="محصولات منتخب"
        dec="انتخابی از بهترین عودهای وارداتی از عمان"
      />

      {products.length === 0 ? (
        <p className="py-16 text-center font-dana text-text-primary">
          محصولی برای نمایش وجود ندارد.
        </p>
      ) : (
        <div className="grid-product">
          {products.map((item) => (
            <ProductCart key={item.id} data={item} />
          ))}
        </div>
      )}

      <div className="flex justify-center">
        <Link
          href="/products"
          className="rounded-12 border border-primary px-6 py-3 font-dana text-primary transition hover:bg-primary hover:text-bg-primary"
        >
          مشاهده همه محصولات
        </Link>
      </div>
    </section>
  );
};

export default ProductsPage;
