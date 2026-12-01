"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { ThemeSwitch } from "../themeswitcher/ThemeSwitcher";
import { SettingIcon } from "@components/atoms/SvgIcons";
import LanguageSwitcher from "../languageswitcher/LanguageSwitcher";

//TODO cogwheel going in outside of screen when not fullscreen

export const FloatingUtilsBar = () => {
  const t = useTranslations("ui");
  const [notTop, setNotTop] = useState(false);
  const [showToolBar, setShowToolBar] = useState(false);

  const toggleToolBar = () => {
    setShowToolBar(!showToolBar);
  };

  useEffect(() => {
    function handleScroll() {
      setNotTop(window.scrollY > 0);
    }

    handleScroll();

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [setNotTop]);

  // At the top of the page the same controls are in the header,
  // so the hidden toolbar is kept out of the tab order with inert.
  return (
    <div
      inert={!notTop}
      className={`fixed duration-1000 top-2 z-150 transition-all ${
        showToolBar ? "" : "-translate-x-40"
      } ${notTop ? "" : "pointer-events-none"}`}>
      <div
        className={`glass-morphism-tool_bar transition-all group flex items-center justify-between ${
          notTop ? "animate-tools-slide-in" : "animate-tools-slide-out"
        }`}>
        <div className={`flex right-0 transition-all top-0 gap-4`}>
          <div
            inert={!showToolBar}
            className="flex gap-4">
            <LanguageSwitcher />
            <ThemeSwitch />
          </div>
          <button
            type="button"
            aria-label={t("settings")}
            title={t("settings")}
            aria-expanded={showToolBar}
            className={`absolute top-0 left-[140px] transition-all  duration-500 hover:animate-cog-spin
          ${
            showToolBar
              ? "not-hover:animate-out-cog-spin animate-out-cog-spin"
              : "left-[165px] not-hover:animate-return-cog-spin animate-return-cog-spin"
          }`}
            onClick={toggleToolBar}>
            <SettingIcon />
          </button>
        </div>
      </div>
    </div>
  );
};
