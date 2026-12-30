import AboutBrand from "@/components/templates/about/AboutBrand";
import Feature from "@/components/templates/home/Feature";
import Hero from "@/components/templates/home/Hero";
import HomeBlog from "@/components/templates/home/HomeBlog";
import ProductsPage from "@/components/templates/products/ProductsPage";

export default function Home() {
  return (
    <main>
      <Hero />
      <ProductsPage />
      <HomeBlog />
      <AboutBrand />
      <Feature />
    </main>
  );
}
