import { useTranslations } from "next-intl";
import { Link, type StaticPathname } from "@i18n/routing";
import NavItem from "../molecules/NavItem";
import LogoComponent from "@components/atoms/Logo";
import HamburgerBar from "../hamburgerbar/HamburgerBar";
import LanguageSwitcher from "@components/ui/header/languageswitcher/LanguageSwitcher";
import { ThemeSwitch } from "@components/ui/header/themeswitcher/ThemeSwitcher";
import { CTAButton } from "@components/atoms/Buttons";

interface MenuItem {
  text: string;
  href: StaticPathname;
}

// The site header: one sticky row with the logo, the menu, language,
// theme and the main CTA. On small screens the menu, language and theme
// are in the hamburger menu.
export const NavBar = ({ content: menuItems }: { content: MenuItem[] }) => {
  const t = useTranslations("ui");

  return (
    <header className="sticky top-0 z-100">
      {/* The blur is on its own layer: a backdrop-filter on the header
          itself would trap the fixed mobile menu inside the header */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 glass-morphism-ui border-b border-light-cloud/80 dark:border-dark-slate"
      />
      <div className="flex items-center justify-between h-16 gap-6 px-4 sm:h-18 sm:px-6 lg:px-12">
        <LogoComponent />
        <nav
          aria-label={t("mainNavigation")}
          className="hidden md:block">
          <ul className="flex items-center gap-6 lg:gap-8">
            {menuItems.map((item) => (
              <NavItem
                key={item.href}
                text={item.text}
                href={item.href}
              />
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-5">
          <div className="items-center hidden gap-5 md:flex">
            <LanguageSwitcher />
            <ThemeSwitch />
          </div>
          <Link
            href="/contact"
            data-track="CTA click"
            data-track-location="header"
            className="hidden rounded-full lg:block">
            <CTAButton className="px-5! py-2.5! text-sm! leading-sm!">
              {t("headerCta")}
            </CTAButton>
          </Link>
          <HamburgerBar menuItems={menuItems} />
        </div>
      </div>
    </header>
  );
};
