"use client";

import NavItem from "../molecules/NavItem";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { CrossIcon, HamburgerIcon } from "@components/atoms/SvgIcons";
import type { StaticPathname } from "@i18n/routing";
import LanguageSwitcher from "@components/ui/header/languageswitcher/LanguageSwitcher";
import { ThemeSwitch } from "@components/ui/header/themeswitcher/ThemeSwitcher";

export default function HamburgerBar({
  menuItems,
}: {
  menuItems: { text: string; href: StaticPathname }[];
}) {
  const t = useTranslations("ui");
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const handleMenuToggle = () => setIsOpen((prev) => !prev);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <div className="flex items-center md:hidden">
      <button
        type="button"
        className="grid w-11 h-11 -mr-2 rounded-full cursor-pointer place-items-center text-light-violet dark:text-dark-lavender hover:bg-light-mist dark:hover:bg-dark-onyx"
        onClick={handleMenuToggle}
        aria-label={t("openMenu")}
        aria-expanded={isOpen}
        aria-controls="mobile-menu">
        <HamburgerIcon />
      </button>

      {/* inert keeps the closed (off-screen) menu out of the tab order */}
      <div
        id="mobile-menu"
        ref={menuRef}
        inert={!isOpen}
        className={`fixed top-0 z-100 right-0 w-screen h-screen transition-transform duration-300 transform ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}>
        <nav
          aria-label={t("mainNavigation")}
          className="relative z-100 flex flex-col items-center justify-center gap-12 h-dvh bg-light-snow dark:bg-dark-midnight">
          <button
            type="button"
            className="absolute cursor-pointer top-2 right-2 w-12 h-12 grid place-items-center rounded-full hover:bg-light-mist dark:hover:bg-dark-onyx"
            onClick={handleMenuToggle}
            aria-label={t("closeMenu")}>
            <CrossIcon />
          </button>
          <ul className="flex flex-col items-center gap-6">
            {menuItems.map((menu) => (
              <NavItem
                onClick={() => setIsOpen(false)}
                textSize="text-h4"
                key={menu.href}
                text={menu.text}
                href={menu.href}
              />
            ))}
          </ul>
          <div className="flex items-center gap-8">
            <LanguageSwitcher />
            <ThemeSwitch />
          </div>
        </nav>
      </div>
    </div>
  );
}
