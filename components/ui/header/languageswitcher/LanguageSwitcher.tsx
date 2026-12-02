"use client";

import Image from "next/image";
import { useParams } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import {
  landingFromSlug,
  landingSlugs,
  localizedPath,
  routing,
  serviceFromSlug,
  serviceSlugs,
  siteUrls,
  usePathname,
  type Locale,
} from "@i18n/routing";

// Link to the same page in the other language. The languages live on
// different domains and have translated URLs (and service slugs), so this
// is a plain <a> with a full URL instead of <Link>.
const otherLanguageHref = (
  pathname: string,
  params: Record<string, string | string[] | undefined>,
  from: Locale,
  to: Locale
) => {
  const pathParams: Record<string, string> = {};
  if (typeof params.service === "string") {
    const service = serviceFromSlug(params.service, from);
    pathParams.service = service ? serviceSlugs[service][to] : params.service;
  }
  if (typeof params.slug === "string") {
    pathParams.slug = params.slug;
  }
  if (typeof params.landing === "string") {
    const landing = landingFromSlug(params.landing, from);
    pathParams.landing = landing ? landingSlugs[landing][to] : params.landing;
  }
  const path = localizedPath(pathname, to, pathParams);

  // Locally, both languages run on the same host with a /no or /en prefix
  const isLocal =
    process.env.NODE_ENV === "development" ||
    (typeof window !== "undefined" &&
      (window.location.hostname === "localhost" ||
        window.location.hostname.startsWith("127.")));
  if (isLocal) {
    return `/${to}${path === "/" ? "" : path}`;
  }
  return `${siteUrls[to]}${path === "/" ? "" : path}`;
};

export default function LanguageSwitcher({ className = "" }) {
  const t = useTranslations("ui");
  const params = useParams();
  // The internal pathname, e.g. "/services/[service]" on /tjenester/seo.
  // usePathname() can't resolve dynamic routes while pages are prerendered,
  // so those are recognized from their params instead.
  const currentPathname = usePathname();
  const pathname = params.service
    ? "/services/[service]"
    : params.slug
      ? "/portfolio/[slug]"
      : params.landing
        ? "/[landing]"
        : currentPathname;
  const currentLocale = useLocale() as Locale;

  return (
    <div className={className}>
      <ul
        aria-label={t("chooseLanguage")}
        className="flex gap-3">
        {routing.locales.map((locale) => (
          <li key={locale}>
            <a
              href={otherLanguageHref(pathname, params, currentLocale, locale)}
              hrefLang={locale === "no" ? "nb" : "en"}
              aria-current={currentLocale === locale ? "true" : undefined}>
              <Image
                className={`w-fit h-5 hover:scale-125 transition cursor-pointer ${
                  currentLocale === locale
                    ? "scale-110 opacity-100 outline-[1px] outline-dark-lavender dark:outline-light-violet"
                    : "opacity-60"
                }`}
                src={`/images/flags/${locale}.png`}
                width={450}
                alt={t(`languages.${locale}`)}
                height={300}
              />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
