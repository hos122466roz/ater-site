import Auth from "@/components/templates/auth/Auth";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "ورود | ثبت‌نام",
  description: "ورود یا ثبت‌نام در فروشگاه آتر.",
  path: "/auth",
  index: false,
});

const Page = () => {
  return <Auth />;
};

export default Page;
