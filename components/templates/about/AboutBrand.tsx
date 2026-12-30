import image from "@/public/images/about/nakhaloman-04012018-yard-inside-medieval-arabian-fort_1205686-27.jpg";
import Image from "next/image";
import Link from "next/link";

const AboutBrand = () => {
  return (
    <section id="about" className="bg-bg-surface">
      <div className="container flex flex-col items-center gap-10 lg:flex-row-reverse lg:gap-16">
        <div className="relative w-full lg:w-3/5">
          <div className="pointer-events-none absolute -bottom-4 -left-4 hidden h-3/4 w-3/4 rounded-[28px] border border-primary/35 lg:block" />
          <div className="relative aspect-[16/10] overflow-hidden rounded-24">
            <Image
              src={image}
              alt="قلعه نخل عمان، خاستگاه عودهای آتر"
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover object-[center_68%]"
            />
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
          <Link
            href="/products"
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
