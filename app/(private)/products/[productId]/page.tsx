import { Api } from "@/config/api";
import { axiosServer } from "@/lib/axios-server";
import { notFound } from "next/navigation";
import axios from "axios";
import ProductDetails from "@/components/templates/products/product-details/ProductDetails";
import JsonLd from "@/components/common/seo/JsonLd";
import { getProductById, productHref, productImage } from "@/lib/products";
import { mediaUrl } from "@/lib/media";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl, siteUrl } from "@/lib/site";
import type { Metadata } from "next";

interface PageProps {
  params: Promise<{
    productId: string;
  }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { productId } = await params;
  const product = await getProductById(productId);

  if (!product) {
    return {
      title: "محصول پیدا نشد",
      robots: { index: false, follow: false },
    };
  }

  const description =
    product.description ||
    `خرید ${product.title} از آتر؛ عود طبیعی عمان با ارسال به سراسر ایران.`;

  return pageMetadata({
    title: product.title,
    description,
    path: productHref(product),
    image: mediaUrl(productImage(product)) || "/images/head/product-head.png",
  });
}

const Page = async ({ params }: PageProps) => {
  const { productId } = await params;
  const api = await axiosServer();

  try {
    const { data } = await api.get(`${Api.product.getProduct}/${productId}`);
    if (!data.product) notFound();

    const product = data.product;
    const pageUrl = absoluteUrl(productHref(product));
    const image = mediaUrl(productImage(product));
    const price = Number(product.price) || 0;
    const discount = Number(product.discountPercent) || 0;
    const finalPrice = discount
      ? Math.round(price - (price * discount) / 100)
      : price;

    const jsonLd = [
      {
        "@context": "https://schema.org",
        "@type": "Product",
        name: product.title,
        description: product.description,
        image: image ? [image] : undefined,
        sku: String(product.id),
        brand: { "@type": "Brand", name: "آتر" },
        offers: {
          "@type": "Offer",
          url: pageUrl,
          priceCurrency: "IRR",
          price: finalPrice,
          availability: "https://schema.org/InStock",
        },
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "خانه", item: siteUrl() },
          {
            "@type": "ListItem",
            position: 2,
            name: "محصولات",
            item: absoluteUrl("/products"),
          },
          {
            "@type": "ListItem",
            position: 3,
            name: product.title,
            item: pageUrl,
          },
        ],
      },
    ];

    return (
      <>
        <JsonLd data={jsonLd} />
        <ProductDetails product={data.product} cart={data?.cart} />
      </>
    );
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 404) {
      notFound();
    }

    throw error;
  }
};

export default Page;
