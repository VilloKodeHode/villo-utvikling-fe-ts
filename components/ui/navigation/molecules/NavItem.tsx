"use client";

import { Link, usePathname } from "@i18n/routing";

interface NavItemProps {
  text: string;
  href: string;
  onClick?: () => void;
  className?: string;
  textSize?: string;
}

const NavItem = ({
  text,
  href,
  onClick,
  className = "",
  textSize,
}: NavItemProps) => {
  // Pathname without the locale, e.g. "/services/SEO"
  const pathname = usePathname();
  const isActive = href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <li className={`relative group ${className}`}>
      <Link
        href={href}
        onClick={onClick}
        aria-current={isActive ? "page" : undefined}
        className="block">
        <span
          className={`${textSize} block text-light-obsidian dark:text-dark-ice z-10`}>
          {text}
        </span>
        <span
          className={`${
            isActive ? "h-1.5" : "group-hover:h-1.5"
          } absolute block w-full h-0 transition-[height] bg-light-violet dark:bg-dark-lavender`}
        />
      </Link>
    </li>
  );
};

export default NavItem;
