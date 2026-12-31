import { Home, ShoppingBag, Newspaper, Gift, Info, Images } from "lucide-react";

export const menuHeader = [
  {
    title: "خانه",
    id: 1,
    href: "/",
    icon: Home,
  },
  {
    title: "محصولات",
    id: 2,
    href: "/products",
    icon: ShoppingBag,
  },
  {
    title: "مجله",
    id: 3,
    href: "/blog",
    icon: Newspaper,
  },
  {
    title: "از نگاه شما",
    id: 5,
    href: "/explore",
    icon: Images,
  },
  {
    title: "ارسال هدیه ",
    id: 4,
    href: "/gift-page",
    icon: Gift,
  },
  {
    title: " درباره ما ",
    id: 6,
    href: "/about",
    icon: Info,
  },
];
