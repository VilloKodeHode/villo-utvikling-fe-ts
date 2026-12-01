"use client";

import NavItem from "../molecules/NavItem";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { CrossIcon, HamburgerIcon } from "@components/atoms/SvgIcons";
import type { StaticPathname } from "@i18n/routing";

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
    <div className="z-100 flex absolute pr-2 sm:pr-4 lg:pr-8 top-0 right-0 items-center h-full rounded-bl-full md:hidden">
      <button
        type="button"
        className="block ml-8 duration-200 cursor-pointer hover:scale-110 text-light-violet dark:text-dark-lavender"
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
          className="relative z-100 flex justify-center h-screen bg-light-cloud/98 dark:bg-dark-onyx/98">
          <button
            type="button"
            className="absolute cursor-pointer top-3 right-3 w-14 h-14 flex items-center justify-center transition rounded-md"
            onClick={handleMenuToggle}
            aria-label={t("closeMenu")}>
            <CrossIcon />
          </button>
          <div className="flex items-center justify-center w-full h-2/3">
            <ul className="flex flex-col items-center justify-center w-full gap-8 p-2 pt-4">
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
          </div>
        </nav>
      </div>
    </div>
  );
}
