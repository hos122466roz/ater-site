import Link from "next/link";
import HeroMedia from "./HeroMedia";

const Hero = () => {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden">
      <HeroMedia />

      <div className="absolute inset-0 bg-gradient-to-l from-bg-secondary via-bg-secondary/80 to-bg-secondary/15 [[data-theme=light]_&]:hidden" />
      <div className="absolute inset-0 bg-gradient-to-t from-bg-secondary via-transparent to-black/45 [[data-theme=light]_&]:hidden" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-10 bg-[linear-gradient(to_top,var(--bg-secondary),transparent)] [[data-theme=light]_&]:block" />

      <div className="container relative z-10 pt-24">
        <div className="max-w-xl space-y-6 text-right [[data-theme=light]_&]:rounded-[28px] [[data-theme=light]_&]:bg-bg-secondary [[data-theme=light]_&]:p-6 sm:[[data-theme=light]_&]:p-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-secondary/40 bg-bg-primary/40 px-4 py-1.5 font-dana text-sm text-secondary backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
            عود طبیعی · واردات مستقیم از عمان
          </span>

          <div className="space-y-3">
            <h1 className="font-morabba-bold text-4xl leading-none text-secondary sm:text-6xl lg:text-7xl">
              آتــــــر
            </h1>
            <h2 className="font-morabba-bold text-2xl text-text-primary sm:text-4xl">
              اصالتی از سرزمین عمان
            </h2>
            <p className="font-morabba-medium text-lg text-secondary sm:text-2xl">
              اکنون در ایران
            </p>
          </div>

          <div className="h-px w-28 bg-gradient-to-l from-primary to-secondary" />

          <p className="max-w-md font-dana text-base leading-8 text-text-primary sm:text-lg">
            واردات مستقیم از عمان. کیفیتی اصیل، رایحه‌ای ماندگار و تجربه‌ای
            متفاوت از عودهای لوکس.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href="/products"
              className="rounded-12 bg-primary px-6 py-3 font-dana-demibold text-bg-primary transition hover:bg-secondary"
            >
              مشاهده محصولات
            </Link>
            <Link
              href="#about"
              className="rounded-12 border border-secondary/50 px-6 py-3 font-dana text-secondary transition hover:border-secondary hover:bg-secondary/10"
            >
              داستان برند
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
