import { useTranslations } from "next-intl";
import NavItem from "../molecules/NavItem";
import LogoComponent from "@components/atoms/Logo";
import HamburgerBar from "../hamburgerbar/HamburgerBar";
import type { StaticPathname } from "@i18n/routing";

interface MenuItem {
  text: string;
  href: StaticPathname;
}

export const NavBar = ({ content: menuItems }: { content: MenuItem[] }) => {
  const t = useTranslations("ui");

  return (
    <div className="relative">
      <div
        className={`flex z-100 w-full px-2 sm:px-4 lg:px-8 h-[112px] justify-between items-center glass-morphism-ui border-t-[1px] border-light-cloud dark:border-dark-slate overflow-x-hidden `}>
        <div className="absolute w-0 left-0 bottom-0 h-0.5 duration-1000 transition-[width] dark:w-full bg-dark-slate" />
        <div className="absolute w-full right-0 bottom-0 h-0.5 duration-1000 transition-[width] dark:w-0 bg-light-cloud" />
        <LogoComponent />
        <nav
          aria-label={t("mainNavigation")}
          className="hidden ml-8 md:block">
          <ul className="flex flex-row justify-end h-full items-center gap-8 w-full">
            {menuItems.map((item) => (
              <NavItem
                textSize="text-p"
                key={item.href}
                text={item.text}
                href={item.href}
              />
            ))}
          </ul>
        </nav>
      </div>
      <HamburgerBar menuItems={menuItems} />
    </div>
  );
};
