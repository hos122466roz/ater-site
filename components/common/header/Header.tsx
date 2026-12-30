"use client";

import { menuHeader } from "@/data/data";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import Logo from "../logo/Logo";
import ThemeToggle from "../theme/ThemeToggle";
import ActionsBtnHeader from "./actions-btn-header/ActionsBtnHeader";
import Item from "./Item";

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      <Logo />

      <nav className="hidden lg:block" aria-label="منوی اصلی">
        <ul className="flex items-center gap-x-6 xl:gap-x-10">
          {menuHeader.map((item) => (
            <Item key={item.id} data={item} />
          ))}
        </ul>
      </nav>

      <div className="flex items-center gap-2 sm:gap-3">
        <ThemeToggle />
        <ActionsBtnHeader />
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-primary/40 text-secondary lg:hidden"
          aria-expanded={open}
          aria-label={open ? "بستن منو" : "باز کردن منو"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open ? (
        <nav
          className="absolute inset-x-0 top-[calc(100%+0.5rem)] rounded-2xl border border-primary/25 bg-bg-primary p-3 shadow-xl lg:hidden"
          aria-label="منوی موبایل"
        >
          <ul className="flex flex-col" onClick={() => setOpen(false)}>
            {menuHeader.map((item) => (
              <Item key={item.id} data={item} />
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
};

export default Header;
