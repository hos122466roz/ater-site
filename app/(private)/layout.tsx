import type { Metadata } from "next";
import Header from "@/components/common/header/Header";
import Footer from "@/components/common/footer/Footer";
import { siteUrl } from "@/lib/site";

const siteDescription =
  "آتر، عود طبیعی و اصیل عمان را با روایتی از رایحه، سنت و هنر شرقی عرضه می‌کند.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: "آتر | عود طبیعی عمان",
    template: "%s | آتر",
  },
  description: siteDescription,
  applicationName: "آتر",
  openGraph: {
    type: "website",
    locale: "fa_IR",
    siteName: "آتر",
    title: "آتر | عود طبیعی عمان",
    description: siteDescription,
    url: siteUrl(),
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function StoreLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex min-h-full flex-1 flex-col">
      <Header />
      <div className="flex-1">{children}</div>
      <Footer />
    </div>
  );
}
