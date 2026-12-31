import Link from "next/link";
import HeroMedia from "./HeroMedia";

const Hero = () => {
  return (
    <section className="relative flex min-h-[100svh] items-start overflow-hidden md:min-h-screen md:items-center">
      <HeroMedia />

      <div className="absolute inset-0 z-[3] bg-gradient-to-b from-bg-secondary/80 via-bg-secondary/35 to-transparent md:bg-gradient-to-l md:from-bg-secondary md:via-bg-secondary/80 md:to-bg-secondary/15 [[data-theme=light]_&]:hidden" />
      <div className="absolute inset-0 z-[3] bg-gradient-to-t from-black/35 via-transparent to-black/50 md:from-bg-secondary md:to-black/45 [[data-theme=light]_&]:hidden" />
      <div className="absolute inset-0 z-[3] hidden bg-gradient-to-b from-bg-secondary/88 via-bg-secondary/42 to-transparent md:bg-gradient-to-l md:from-bg-secondary/90 md:via-bg-secondary/52 md:to-transparent [[data-theme=light]_&]:block" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] hidden h-10 bg-[linear-gradient(to_top,var(--bg-secondary),transparent)] [[data-theme=light]_&]:block" />

      <div className="container relative z-10">
        <div className="pt-[4.25rem] md:pt-0">
        <div className="max-w-xl space-y-3 text-right md:space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-secondary/40 bg-bg-primary/40 px-3 py-1 font-dana text-xs text-secondary backdrop-blur-sm md:px-4 md:py-1.5 md:text-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
            عود طبیعی · واردات مستقیم از عمان
          </span>

          <div className="space-y-1.5 md:space-y-3">
            <h1 className="font-morabba-bold text-3xl leading-none text-secondary sm:text-5xl md:text-6xl lg:text-7xl">
              آتــــــر
            </h1>
            <h2 className="font-morabba-bold text-xl leading-8 text-text-primary sm:text-3xl md:text-4xl">
              اصالتی از سرزمین عمان
            </h2>
            <p className="font-morabba-medium text-base text-secondary sm:text-xl md:text-2xl">
              اکنون در ایران
            </p>
          </div>

          <div className="h-px w-20 bg-gradient-to-l from-primary to-secondary md:w-28" />

          <p className="max-w-md font-dana text-sm leading-7 text-text-primary md:text-lg md:leading-8">
            واردات مستقیم از عمان. کیفیتی اصیل، رایحه‌ای ماندگار و تجربه‌ای
            متفاوت از عودهای لوکس.
          </p>

          <div className="flex flex-wrap items-center gap-2 pt-1 md:gap-3 md:pt-2">
            <Link
              href="/products"
              className="rounded-12 bg-primary px-4 py-2.5 font-dana-demibold text-sm text-bg-primary transition hover:bg-secondary md:px-6 md:py-3 md:text-base"
            >
              مشاهده محصولات
            </Link>
            <Link
              href="#about"
              className="rounded-12 border border-secondary/50 px-4 py-2.5 font-dana text-sm text-secondary transition hover:border-secondary hover:bg-secondary/10 md:px-6 md:py-3 md:text-base [[data-theme=light]_&]:bg-bg-secondary/70 [[data-theme=light]_&]:backdrop-blur-sm"
            >
              داستان برند
            </Link>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
