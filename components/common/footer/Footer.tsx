import Logo from "../logo/Logo";
import { Mail, MapPinCheckInside, PhoneCall } from "lucide-react";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-bg-primary ">
      <div className="container grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr]">
        <div className="max-w-xl">
          <Logo />
          <p className="text-secondary text-justify leading-8">
            در آتر، عودهای طبیعی و اصیل را مستقیماً از سرزمین عمان انتخاب و با
            دقت به ایران عرضه می‌کنیم. هدف ما ارائه رایحه‌هایی ماندگار، خالص و
            باکیفیت است که اصالت، آرامش و هنر شرقی را در هر لحظه به همراه داشته
            باشند. ما باور داریم هر رایحه، داستانی برای روایت دارد و آتر پلی
            میان سنت اصیل عمان و سلیقه امروز شماست.
          </p>
        </div>
        <div>
          <h6 className="text-xl text-secondary">دسترسی سریع</h6>
          <div className="w-20 h-1 bg-primary my-4"></div>
          <nav
            className="flex flex-col gap-3 text-secondary"
            aria-label="پاورقی"
          >
            <Link href="/products">محصولات</Link>
            <Link href="/blog">مجله</Link>
            <Link href="/explore">از نگاه شما</Link>
            <Link href="/gift-page">ارسال هدیه</Link>
          </nav>
        </div>
        <div>
          <h6 className="text-xl text-secondary">اطلاعات تماس</h6>
          <div className="w-20 h-1 bg-primary my-4"></div>
          <div className="*:flex space-y-6 *:gap-x-4 *:items-center">
            <div className="text-secondary">
              <PhoneCall />

              <Link href={"tel:+989139587385"}>09139587385</Link>
            </div>
            <div className="text-secondary">
              <PhoneCall />

              <Link href={"tel:+989140417385"}>09140418573</Link>
            </div>
            <div className="text-secondary">
              <Mail />{" "}
              <Link className="break-all" href={"mailto:ater.oud405@gmail.com"}>
                ater.oud405@gmail.com
              </Link>
            </div>
            <div className="text-secondary">
              <MapPinCheckInside />{" "}
              <Link href={"mailto:ater.oud405@gmail.com"}>
                اصفهان -  مشتاق سوم - لاله غربی - کوچه علی خانی شرقی{" "}
              </Link>
            </div>
          </div>
        </div>
        {/* <div>
          <h6 className="text-xl text-secondary">
            {" "}
            آتر را در صفحات مجازی دنبال کنید
          </h6>
          <div className="w-20 h-1 bg-primary my-4"></div>
          <div className="*:flex space-y-6 *:gap-x-4 *:items-center">
            <div className="text-secondary">
              <Link href={"tel:+989120409640"}>
                {" "}
                <PhoneCall />
              </Link>
            </div>
            <div className="text-secondary">
              <Mail /> <Link href={"mailto:ater.oud405@gmail.com"}>Send </Link>
            </div>
            <div className="text-secondary">
              <Link href={"mailto:ater.oud405@gmail.com"}>
                اصفهان - خیابان جی{" "}
              </Link>
            </div>
          </div>
        </div> */}
      </div>
    </footer>
  );
};

export default Footer;
