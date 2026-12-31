import Image from "next/image";
import {
  Leaf,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";
import AboutMap from "@/components/templates/about/AboutMap";
import TitlePage from "@/components/common/title/TitlePage";

const phones = ["09139587385", "09140418573"];

const founders = [
  {
    name: "حسین روزدار",
    role: "هم‌بنیان‌گذار آتر",
    accent: "rose" as const,
    description:
      "با علاقه به تجارت، کیفیت و خلق تجربه‌ای متفاوت، در مسیر شکل‌گیری و توسعه برند آتر فعالیت می‌کنم. باور دارم اعتماد مشتری و اصالت محصول، پایه‌های اصلی یک برند ماندگار هستند.",
  },
  {
    name: "محمد جعفری",
    role: "هم‌بنیان‌گذار آتر",
    accent: "teal" as const,
    description:
      "با نگاه به کیفیت، اصالت و جزئیات، در کنار تیم آتر تلاش می‌کنم محصولاتی ارزشمند و تجربه‌ای رضایت‌بخش برای مشتریان فراهم کنیم.",
  },
];

const contactItems = [
  {
    icon: MapPin,
    label: "نشانی فروشگاه",
    value: "اصفهان، مشتاق سوم، لاله غربی، کوچه علی خانی شرقی",
    href: "https://maps.google.com/?q=32.637,51.718",
  },
  ...phones.map((phone) => ({
    icon: Phone,
    label: "تماس",
    value: phone,
    href: `tel:+98${phone.slice(1)}`,
    ltr: true,
  })),
  {
    icon: Mail,
    label: "ایمیل",
    value: "ater.oud405@gmail.com",
    href: "mailto:ater.oud405@gmail.com",
  },
];

export default function AboutPage() {
  return (
    <main dir="rtl" className="space-y-20 pb-8">
      <section className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div>
          <p className="mb-3 text-sm text-primary">درباره برند</p>
          <h1 className="font-morabba-bold text-4xl text-secondary md:text-6xl">
            داستان آتر
          </h1>
          <div className="mt-5 h-px w-16 bg-primary" />

          <p className="mt-6 text-base leading-9 text-text-muted">
            آتر از علاقه به رایحه‌های اصیل و هنر شرقی متولد شد. ما با انتخاب
            عودهای طبیعی و اصیل از سرزمین عمان تلاش می‌کنیم تجربه‌ای متفاوت از
            آرامش، کیفیت و اصالت را به خانه‌های شما بیاوریم.
          </p>

          <blockquote className="mt-8 rounded-24 border border-primary/20 bg-bg-card p-5">
            <div className="mb-3 flex items-center gap-2 text-primary">
              <Leaf className="size-5" />
              <span className="text-sm">باور ما</span>
            </div>
            <p className="font-morabba-medium text-xl leading-9 text-text-primary">
              هر رایحه، داستانی برای روایت دارد؛ آتر پلی میان اصالت سنت عمان و
              سلیقه امروز شماست.
            </p>
          </blockquote>
        </div>

        <div className="relative">
          <div className="pointer-events-none absolute -bottom-4 -left-4 hidden h-3/4 w-3/4 rounded-24 border border-primary/30 lg:block" />
          <div className="relative overflow-hidden rounded-t-[7rem] rounded-b-24 border border-primary/20">
            <Image
              src="/images/about/team.png"
              alt="تیم آتر در کنار نشان طلایی برند"
              width={1448}
              height={1086}
              priority
              className="h-auto w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section>
        <TitlePage
          title="آشنایی با بنیان‌گذاران آتر"
          dec="پشت هر برند، افرادی هستند که با انگیزه، تلاش و نگاه مشترک، مسیر ساختن یک تجربه متفاوت را آغاز می‌کنند."
        />

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {founders.map((founder) => {
            const isRose = founder.accent === "rose";
            const avatar = isRose ? "bg-accent-rose" : "bg-accent-teal";
            const line = isRose ? "bg-accent-rose/70" : "bg-accent-teal/70";
            const hover = isRose
              ? "hover:border-accent-rose/40"
              : "hover:border-accent-teal/40";

            return (
              <article
                key={founder.name}
                className={`overflow-hidden rounded-24 border border-primary/15 bg-bg-card transition ${hover}`}
              >
                <div className={`h-0.5 w-full ${line}`} />
                <div className="p-6 sm:p-7">
                  <div className="flex items-center gap-4">
                    <span
                      className={`flex h-14 w-14 items-center justify-center rounded-full text-lg text-white ${avatar}`}
                    >
                      {founder.name.trim().slice(0, 1)}
                    </span>
                    <div>
                      <h3 className="font-morabba-bold text-2xl text-text-primary">
                        {founder.name}
                      </h3>
                      <p className="mt-1 text-sm text-primary">{founder.role}</p>
                    </div>
                  </div>
                  <p className="mt-5 text-sm leading-8 text-text-muted">
                    {founder.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section>
        <TitlePage
          title="به ما سر بزنید"
          dec="برای مشاوره خرید، پیگیری سفارش یا بازدید از فروشگاه با ما در تماس باشید."
        />

        <div className="mt-10 grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {contactItems.map((item) => {
              const Icon = item.icon;

              return (
                <a
                  key={`${item.label}-${item.value}`}
                  href={item.href}
                  target={item.icon === MapPin ? "_blank" : undefined}
                  rel={item.icon === MapPin ? "noreferrer" : undefined}
                  className="flex items-start gap-4 rounded-24 border border-primary/15 bg-bg-card p-4 transition hover:border-primary/40"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Icon className="size-5" />
                  </span>
                  <span>
                    <span className="block text-xs text-text-muted">
                      {item.label}
                    </span>
                    <span
                      className="mt-1 block text-sm leading-7 text-text-primary"
                      dir={"ltr" in item && item.ltr ? "ltr" : undefined}
                    >
                      {item.value}
                    </span>
                  </span>
                </a>
              );
            })}

            <div className="flex items-center gap-3 rounded-24 border border-primary/15 bg-bg-surface px-4 py-3 text-sm text-text-muted sm:col-span-2 lg:col-span-1">
              <Sparkles className="size-4 shrink-0 text-primary" />
              پاسخگویی برای خرید، ارسال و اصالت کالا
            </div>
          </div>

          <div className="min-h-[22rem] overflow-hidden rounded-24 border border-primary/20 bg-bg-card lg:min-h-[28rem]">
            <AboutMap />
          </div>
        </div>
      </section>
    </main>
  );
}
