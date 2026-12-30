import OmanMap from "@/components/common/svg/OmanMap";
import SupportIcon from "@/components/common/svg/SupportIcon";
import TruckIcon from "@/components/common/svg/TruckIcon";
import WarrantyIcon from "@/components/common/svg/WarrantyIcon";

const featureData = [
  {
    title: "پشتیبانی اختصاصی",
    dec: "پاسخگوی شما در تمام مراحل خرید",
    id: 1,
    icon: SupportIcon,
  },
  {
    title: "ارسال ایمن به سراسر ایران",
    dec: "بسته‌بندی استاندارد و مطمئن",
    id: 2,
    icon: TruckIcon,
  },
  {
    title: "ضمانت اصالت کالا",
    dec: "عودهای طبیعی و باکیفیت تضمینی",
    id: 3,
    icon: WarrantyIcon,
  },
  {
    title: "واردات مستقیم از عمان",
    dec: "بدون واسطه، با تضمین اصالت",
    id: 4,
    icon: OmanMap,
  },
];

const Feature = () => {
  return (
    <section className="container">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {featureData.map((item) => {
          const Icon = item.icon;
          return (
            <article
              key={item.id}
              className="relative flex flex-col items-center gap-3 overflow-hidden rounded-24 border border-primary/15 bg-bg-card px-5 py-8 text-center transition duration-300 hover:border-primary/45"
            >
              <span className="absolute inset-x-8 top-0 h-px bg-gradient-to-l from-transparent via-primary to-transparent" />
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-primary/40 bg-primary/10 [&_svg]:h-9 [&_svg]:w-9">
                <Icon />
              </div>
              <h3 className="font-dana-demibold text-lg text-secondary">
                {item.title}
              </h3>
              <p className="font-dana text-sm leading-7 text-text-muted">
                {item.dec}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default Feature;
