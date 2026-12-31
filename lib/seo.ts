import type { Metadata } from "next";
import { absoluteUrl, siteUrl } from "@/lib/site";

export const SITE_NAME = "آتر";
export const SITE_TITLE = "آتر | عود طبیعی عمان";
export const SITE_DESCRIPTION =
  "آتر، عود طبیعی و اصیل عمان را با روایتی از رایحه، سنت و هنر شرقی عرضه می‌کند. خرید عود طبیعی، بخور و هدیه عود با ارسال به سراسر ایران.";
export const SITE_KEYWORDS = [
  "عود",
  "عود طبیعی",
  "عود عمان",
  "خرید عود",
  "بخور",
  "آتر",
  "عود طبیعی عمان",
];
export const DEFAULT_OG_IMAGE = "/images/logo/logo.png";

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  image?: string | null;
  type?: "website" | "article";
  index?: boolean;
  absoluteTitle?: boolean;
};

export function pageMetadata({
  title,
  description,
  path,
  image,
  type = "website",
  index = true,
  absoluteTitle = false,
}: PageMetaInput): Metadata {
  const url = absoluteUrl(path);
  const ogImage = image || DEFAULT_OG_IMAGE;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords: SITE_KEYWORDS,
    alternates: { canonical: url },
    openGraph: {
      type,
      locale: "fa_IR",
      url,
      title,
      description,
      siteName: SITE_NAME,
      images: [{ url: ogImage, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
    robots: {
      index,
      follow: index,
      googleBot: {
        index,
        follow: index,
      },
    },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: siteUrl(),
    logo: absoluteUrl(DEFAULT_OG_IMAGE),
    email: "ater.oud405@gmail.com",
    telephone: ["+989139587385", "+989140417385"],
    address: {
      "@type": "PostalAddress",
      addressLocality: "اصفهان",
      streetAddress: "مشتاق سوم، لاله غربی، کوچه علی خانی شرقی",
      addressCountry: "IR",
    },
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: siteUrl(),
    inLanguage: "fa-IR",
    description: SITE_DESCRIPTION,
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
    },
  };
}
