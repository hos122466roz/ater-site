import AboutBrand from "@/components/templates/about/AboutBrand";
import Feature from "@/components/templates/home/Feature";
import Hero from "@/components/templates/home/Hero";
import HomeBlog from "@/components/templates/home/HomeBlog";
import HomeExplore from "@/components/templates/home/HomeExplore";
import ProductsPage from "@/components/templates/products/ProductsPage";
import JsonLd from "@/components/common/seo/JsonLd";
import {
  SITE_DESCRIPTION,
  SITE_TITLE,
  organizationJsonLd,
  pageMetadata,
  websiteJsonLd,
} from "@/lib/seo";

export const revalidate = 60;

export const metadata = pageMetadata({
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  path: "/",
  absoluteTitle: true,
});

export default function Home() {
  return (
    <main>
      <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
      <Hero />
      <ProductsPage />
      <HomeBlog />
      <HomeExplore />
      <AboutBrand />
      <Feature />
    </main>
  );
}
