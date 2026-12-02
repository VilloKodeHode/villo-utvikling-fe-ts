"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@i18n/routing";
import { useInternalPathname } from "@i18n/useInternalPathname";
import { CTAButton } from "@components/atoms/Buttons";

// "Book a free website check" bar at the bottom on phones. It shows up once
// the visitor has scrolled past the top of the page, and not on the
// contact page itself.
export function StickyCta() {
  const t = useTranslations("ui");
  const pathname = useInternalPathname();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsVisible(window.scrollY > 400);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (pathname === "/contact") return null;

  return (
    <div
      inert={!isVisible}
      className={`fixed inset-x-0 bottom-0 z-40 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden glass-morphism-ui motion-safe:transition-transform motion-safe:duration-300 ${
        isVisible ? "translate-y-0" : "translate-y-full"
      }`}>
      <Link
        href="/contact"
        data-track="CTA click"
        data-track-location="sticky_mobile"
        className="block rounded-full">
        <CTAButton className="w-full">{t("stickyCta")}</CTAButton>
      </Link>
    </div>
  );
}
