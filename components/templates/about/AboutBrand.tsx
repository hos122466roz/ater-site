import image from "@/public/images/about/nakhaloman-04012018-yard-inside-medieval-arabian-fort_1205686-27.jpg";
import Image from "next/image";
import Link from "next/link";

const highlights = [
  { label: "خاستگاه", value: "عمان" },
  { label: "نوع محصول", value: "عود طبیعی" },
  { label: "عرضه", value: "بدون واسطه" },
];

const AboutBrand = () => {
  return (
    <section id="about" className="relative overflow-hidden bg-bg-surface">
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 bg-[radial-gradient(circle_at_80%_40%,rgba(198,161,90,0.08),transparent_58%)] lg:block" />

      <div className="container relative flex flex-col items-center gap-10 lg:flex-row-reverse lg:gap-16">
        <div className="relative w-full lg:w-3/5">
          <div className="pointer-events-none absolute -bottom-4 -left-4 hidden h-3/4 w-3/4 rounded-[28px] border border-primary/35 lg:block" />

          <div className="relative overflow-hidden rounded-[28px] border border-primary/25 bg-bg-secondary shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
            <div className="relative aspect-[16/10]">
              <Image
                src={image}
                alt="قلعه نخل عمان، خاستگاه عودهای آتر"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover object-[center_68%] brightness-[0.62] contrast-[1.12] saturate-[0.82] sepia-[0.18] [[data-theme=light]_&]:brightness-100 [[data-theme=light]_&]:contrast-100 [[data-theme=light]_&]:saturate-100 [[data-theme=light]_&]:sepia-0"
              />
              <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(14,11,9,0.78),rgba(14,11,9,0.18)_42%,rgba(14,11,9,0.28))] [[data-theme=light]_&]:bg-[linear-gradient(to_top,rgba(28,20,14,0.28),transparent_46%)]" />
              <div className="absolute inset-0 shadow-[inset_0_0_80px_rgba(8,6,4,0.55)] [[data-theme=light]_&]:shadow-none" />
            </div>

            <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 sm:inset-x-5 sm:bottom-5">
              <div className="rounded-2xl border border-primary/30 bg-bg-secondary/75 px-3 py-2 backdrop-blur-md">
                <p className="font-dana text-[11px] text-text-muted">خاستگاه عود</p>
                <p className="font-dana-medium text-sm text-secondary">
                  قلعه نخل · عمان
                </p>
              </div>
              <span className="hidden rounded-full border border-primary/35 bg-bg-primary/50 px-3 py-1 font-dana text-xs text-primary backdrop-blur-md sm:inline-flex">
                واردات مستقیم
              </span>
            </div>
          </div>
        </div>

        <div className="w-full space-y-5 lg:w-2/5">
          <p className="font-dana text-sm tracking-wide text-secondary">
            درباره آتر
          </p>
          <h3 className="font-morabba-bold text-3xl leading-snug text-text-primary sm:text-4xl">
            عودهای اصیل عمان
          </h3>
          <p className="font-dana-medium text-lg text-secondary">
            هدیه‌ای از طبیعت خالص
          </p>
          <div className="h-px w-20 bg-gradient-to-l from-primary to-secondary" />
          <p className="text-justify font-dana text-base leading-8 text-text-primary/90">
            در آتر، عودهای طبیعی و اصیل را مستقیماً از سرزمین عمان انتخاب و با
            دقت به ایران عرضه می‌کنیم. هدف ما ارائه رایحه‌هایی ماندگار، خالص و
            باکیفیت است که اصالت، آرامش و هنر شرقی را در هر لحظه به همراه داشته
            باشند. هر رایحه داستانی برای روایت دارد و آتر پلی میان سنت اصیل عمان
            و سلیقه امروز شماست.
          </p>

          <div className="grid grid-cols-3 gap-2">
            {highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-primary/20 bg-bg-card/80 px-3 py-3 text-center"
              >
                <p className="font-dana text-[11px] text-text-muted">{item.label}</p>
                <p className="mt-1 font-dana-medium text-sm text-secondary">
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          <Link
            href="/about"
            className="inline-flex items-center gap-2 rounded-12 border border-primary px-5 py-3 font-dana text-primary transition hover:bg-primary hover:text-bg-primary"
          >
            مشاهده بیشتر
          </Link>
        </div>
      </div>
    </section>
  );
};

export default AboutBrand;
