import { useParams, usePathname } from "next/navigation";
import { useLocale } from "next-intl";
import { routing, type Locale } from "./routing";

// The internal pathname of the current page (a key in routing.pathnames),
// e.g. "/contact" on /kontakt and "/services/[service]" on /tjenester/seo.
//
// Use this instead of next-intl's usePathname(). While pages are
// prerendered, that one gets the internal path (/contact) instead of the
// URL (/kontakt), and then reads it as a landing page slug ("/[landing]").
export function useInternalPathname(): string {
  const params = useParams();
  const pathname = usePathname();
  const locale = useLocale() as Locale;

  if (params.service) return "/services/[service]";
  if (params.slug) return "/portfolio/[slug]";
  if (params.landing) return "/[landing]";

  // Remove a /no or /en prefix, if there is one
  const path =
    pathname === `/${locale}`
      ? "/"
      : pathname.startsWith(`/${locale}/`)
        ? pathname.slice(locale.length + 1)
        : pathname;

  const match = Object.entries(routing.pathnames).find(
    ([internal, localized]) =>
      internal === path ||
      (typeof localized !== "string" && localized[locale] === path)
  );
  return match ? match[0] : path;
}
