import AboutPage from "@/components/templates/about/AboutPage";
import Head from "@/components/common/head/Head";
import JsonLd from "@/components/common/seo/JsonLd";
import { organizationJsonLd, pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

const description =
  "با تیم آتر آشنا شوید؛ فروش عود طبیعی عمان و پاسخ به پرسش‌های خرید، ارسال و اصالت کالا.";

export const metadata = pageMetadata({
  title: "درباره ما",
  description,
  path: "/about",
  image: "/images/head/about-head.png",
});

const Page = () => {
  return (
    <div>
      <JsonLd
        data={[
          organizationJsonLd(),
          {
            "@context": "https://schema.org",
            "@type": "AboutPage",
            name: "درباره آتر",
            url: absoluteUrl("/about"),
            description,
            inLanguage: "fa-IR",
          },
        ]}
      />
      <Head
        image="/images/head/about-head.png"
        title="داستان عطر اصالت"
        dec="با تیم آتر آشنا شوید و برای ارتباط، مشاوره و پاسخ به پرسش‌هایتان با ما در تماس باشید."
      />
      <div className="container !pt-12">
        <AboutPage />
      </div>
    </div>
  );
};

export default Page;
