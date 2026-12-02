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
  textSize,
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
