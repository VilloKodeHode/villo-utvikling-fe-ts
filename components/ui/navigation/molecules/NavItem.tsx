"use client";

import { Link, type StaticPathname } from "@i18n/routing";
import { useInternalPathname } from "@i18n/useInternalPathname";

interface NavItemProps {
  text: string;
  href: StaticPathname;
  onClick?: () => void;
  className?: string;
  textSize?: string;
}

const NavItem = ({
  text,
  href,
  onClick,
  className = "",
  textSize = "text-p",
}: NavItemProps) => {
  // The internal pathname, e.g. "/services/[service]" on /tjenester/seo
  const pathname = useInternalPathname();
  const isActive = href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <li className={`relative group ${className}`}>
      <Link
        href={href}
        onClick={onClick}
        aria-current={isActive ? "page" : undefined}
        className={`block py-1 font-medium transition-colors ${textSize} ${
          isActive
            ? "text-light-violet dark:text-dark-lavender"
            : "text-light-obsidian hover:text-light-violet dark:text-dark-ice dark:hover:text-dark-lavender"
        }`}>
        {text}
        <span
          aria-hidden="true"
          className={`absolute left-0 -bottom-0.5 h-0.5 w-full origin-left rounded-full transition-transform duration-200 bg-light-violet dark:bg-dark-lavender ${
            isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
          }`}
        />
      </Link>
    </li>
  );
};

export default NavItem;
