import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Flame, ShieldCheck, Truck } from "lucide-react";
import AddToCart from "@/components/common/buttons/AddToCart";
import { CartType } from "@/types/Types";

interface Product {
  id: number;
  title: string;
  description: string;
  content: string;
  price: number;
  cover?: {
    url: string;
    filename?: string;
    originalName?: string;
  } | null;
  mainImage?: {
    url: string;
  } | null;
  category?: {
    name: string;
  } | null;
}

interface ProductDetailsProps {
  product: Product;
  cart?: CartType;
}

const formatPrice = (price: number) =>
  new Intl.NumberFormat("fa-IR").format(price);

const benefits = [
  {
    title: "تضمین اصالت",
    text: "عود طبیعی و مستقیم از عمان",
    icon: ShieldCheck,
  },
  {
    title: "ارسال سفارش",
    text: "بسته‌بندی مطمئن به سراسر ایران",
    icon: Truck,
  },
];

const ProductDetails = ({ product, cart }: ProductDetailsProps) => {
  const imagePath = product.mainImage?.url || product.cover?.url || "";
  const imageUrl = imagePath
    ? new URL(imagePath, process.env.NEXT_PUBLIC_API_URL).toString()
    : "/images/logo/logo.png";
  const content = product.content?.replace(/<[^>]*>/g, "").trim();

  return (
    <main className="min-h-screen bg-bg-secondary pt-24 text-text-primary sm:pt-28">
      <div className="mx-auto w-full max-w-6xl px-4 pb-16 sm:px-6">
        <nav className="flex flex-wrap items-center gap-2 text-sm text-text-muted">
          <Link href="/" className="transition hover:text-primary">
            خانه
          </Link>
          <span>/</span>
          <Link href="/products" className="transition hover:text-primary">
            محصولات
          </Link>
          <span>/</span>
          <span className="text-primary">{product.title}</span>
        </nav>

        <section className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-stretch lg:gap-8">
          <div className="relative min-h-[320px] overflow-hidden rounded-24 border border-primary/20 bg-bg-card sm:min-h-[420px] lg:w-[48%]">
            <Image
              src={imageUrl}
              alt={product.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 46vw"
              className="object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg-secondary/50 via-transparent to-transparent" />
            <div className="absolute right-4 top-4 z-10 flex items-center gap-2 rounded-full border border-primary/30 bg-bg-secondary/75 px-3 py-1.5 text-xs text-primary backdrop-blur">
              <Flame size={14} />
              {product.category?.name}{" "}
            </div>
          </div>

          <div className="flex flex-1 flex-col justify-center rounded-24 border border-primary/15 bg-bg-card px-5 py-6 sm:px-8 sm:py-8">
            <p className="text-xs tracking-[0.22em] text-primary">ATER</p>
            <h1 className="mt-3 font-morabba-bold text-4xl leading-tight text-secondary sm:text-5xl">
              {product.title}
            </h1>
            {product.description ? (
              <p className="mt-4 max-w-xl text-base leading-8 text-text-muted">
                {product.description}
              </p>
            ) : null}

            <div className="mt-8 flex flex-col gap-4 border-t border-primary/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm text-text-muted">قیمت</p>
                <p className="mt-1 flex items-baseline gap-2">
                  <span className="font-dana-demibold text-3xl text-primary sm:text-4xl">
                    {formatPrice(product.price)}
                  </span>
                  <span className="text-sm text-text-muted">تومان</span>
                </p>
              </div>
              <AddToCart productId={product.id} cart={cart} showLabel />
            </div>

            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {benefits.map((item) => {
                const Icon = item.icon;
                return (
                  <li
                    key={item.title}
                    className="flex items-center gap-3 rounded-2xl border border-primary/15 bg-bg-secondary px-4 py-3"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Icon size={18} />
                    </span>
                    <span>
                      <span className="block text-sm text-text-primary">
                        {item.title}
                      </span>
                      <span className="mt-0.5 block text-xs leading-6 text-text-muted">
                        {item.text}
                      </span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {content ? (
          <section className="mt-8 rounded-24 border border-primary/15 bg-bg-card px-5 py-7 sm:px-8">
            <h2 className="font-morabba-medium text-2xl text-secondary">
              درباره {product.title}
            </h2>
            <div
              className="article-body mt-4 max-w-3xl"
              dangerouslySetInnerHTML={{ __html: product.content }}
            />
          </section>
        ) : null}

        <section className="mt-8 flex flex-col items-start justify-between gap-4 rounded-24 border border-primary/15 px-5 py-6 sm:flex-row sm:items-center sm:px-8">
          <div>
            <p className="font-morabba-medium text-xl text-secondary">
              بقیه رایحه‌های آتر
            </p>
            <p className="mt-1 text-sm leading-7 text-text-muted">
              عودهای طبیعی عمان را در فروشگاه ببینید.
            </p>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-12 bg-primary px-5 py-3 text-sm text-bg-secondary transition hover:opacity-90"
          >
            مشاهده محصولات
            <ArrowLeft size={16} />
          </Link>
        </section>
      </div>
    </main>
  );
};

export default ProductDetails;
