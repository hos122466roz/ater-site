import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { siteUrl } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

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
  authors: [{ name: "آتر" }],
  creator: "آتر",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "fa_IR",
    siteName: "آتر",
    title: "آتر | عود طبیعی عمان",
    description: siteDescription,
    url: siteUrl(),
  },
  twitter: {
    card: "summary_large_image",
    title: "آتر | عود طبیعی عمان",
    description: siteDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
};
import { ToastContainer } from "react-toastify";
import { Toaster } from "react-hot-toast";
import DeleteModal from "@/components/modals/delete-modal/DeleteModal";
import Script from "next/script";
import SessionRefresh from "@/components/common/SessionRefresh";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fa"
      data-theme="dark"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <Script id="ater-theme" strategy="beforeInteractive">
          {`(function(){try{var t=localStorage.getItem("ater-theme");if(t!=="light"&&t!=="dark")t="dark";document.documentElement.setAttribute("data-theme",t);document.documentElement.style.colorScheme=t;}catch(e){}})();`}
        </Script>
        <SessionRefresh />
        {children}
        <Toaster
          containerStyle={{
            fontSize: "12px",
          }}
        />
        {/* <ToastContainer /> */}
        <DeleteModal/>
      </body>
    </html>
  );
}
