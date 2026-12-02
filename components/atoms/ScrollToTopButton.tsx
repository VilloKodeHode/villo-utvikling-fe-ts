"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";

export function ScrollToTopButton() {
  const t = useTranslations("ui");
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsVisible(window.scrollY > 400);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label={t("scrollToTop")}
      title={t("scrollToTop")}
      inert={!isVisible}
      className={`fixed z-50 bottom-24 md:bottom-4 right-4 grid place-items-center w-12 h-12 rounded-full shadow-lg cursor-pointer transition duration-300 glass-morphism-button hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-violet dark:focus-visible:outline-dark-lavender ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}>
      <svg
        aria-hidden="true"
        className="w-6 h-6"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round">
        <path d="M6 15l6-6 6 6" />
      </svg>
    </button>
  );
}
