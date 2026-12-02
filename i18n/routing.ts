import { defineRouting } from "next-intl/routing";
import { createNavigation } from "next-intl/navigation";

// Each language lives on its own domain
export const siteUrls = {
  no: "https://www.villoutvikling.no",
  en: "https://www.villoutvikling.com",
};

// URL slugs for the service pages, per language.
// The keys match "services" in the JSON files.
export const serviceSlugs: Record<string, { no: string; en: string }> = {
  website: { no: "nettside", en: "website" },
  SEO: { no: "seo", en: "SEO" },
  webcontent: { no: "nettinnhold", en: "webcontent" },
  CMS: { no: "cms", en: "CMS" },
  sosialmedia_integration: {
    no: "sosiale-medier",
    en: "sosialmedia_integration",
  },
};

// Case studies, at /portefolje/<slug> and /portfolio/<slug>.
// The content is in "caseStudies.items" in the JSON files, under the same slug.
export const caseStudySlugs = ["bavakt"];

// Local landing pages for industries and places, at the top level,
// e.g. /nettside-for-handverkere. The keys match "landingPages.items"
// in the JSON files.
export const landingSlugs: Record<string, { no: string; en: string }> = {
  handverkere: {
    no: "nettside-for-handverkere",
    en: "websites-for-tradespeople",
  },
  servicebedrifter: {
    no: "nettside-for-servicebedrifter",
    en: "websites-for-service-businesses",
  },
  tonsberg: { no: "nettsider-tonsberg", en: "websites-tonsberg" },
  sandefjord: { no: "nettsider-sandefjord", en: "websites-sandefjord" },
  larvik: { no: "nettsider-larvik", en: "websites-larvik" },
  skien: { no: "nettsider-skien", en: "websites-skien" },
};

export const routing = defineRouting({
  // Optional: Hide the default locale prefix (e.g. /om-oss instead of /no/om-oss)
  localePrefix: "as-needed",
  // A list of all locales that are supported
  locales: ["en", "no"],

  // Used when no locale matches
  defaultLocale: "no",

  // Each domain has one language, so no language cookie is needed
  localeCookie: false,

  // Norwegian URLs on .no and English URLs on .com. The keys are the folder
  // names in app/[lang], and are what <Link href> uses. The old English URLs
  // on .no are redirected in next.config.mjs.
  pathnames: {
    "/": "/",
    "/about": { no: "/om", en: "/about" },
    "/services": { no: "/tjenester", en: "/services" },
    "/services/[service]": {
      no: "/tjenester/[service]",
      en: "/services/[service]",
    },
    "/packages": { no: "/pakker", en: "/packages" },
    "/portfolio": { no: "/portefolje", en: "/portfolio" },
    "/portfolio/[slug]": { no: "/portefolje/[slug]", en: "/portfolio/[slug]" },
    "/contact": { no: "/kontakt", en: "/contact" },
    "/privacy": { no: "/personvern", en: "/privacy" },
    // The slug is translated, see landingSlugs
    "/[landing]": "/[landing]",
  },

  // Domain-based routing for production.
  // The www domains come first, because next-intl redirects to the first
  // domain that matches a locale (and Vercel redirects bare domains to www).
  domains:
    process.env.NODE_ENV === "production"
      ? [
          {
            domain: "www.villoutvikling.com",
            defaultLocale: "en",
            locales: ["en"],
          },
          {
            domain: "www.villoutvikling.no",
            defaultLocale: "no",
            locales: ["no"],
          },
          {
            domain: "villoutvikling.com",
            defaultLocale: "en",
            locales: ["en"],
          },
          {
            domain: "villoutvikling.no",
            defaultLocale: "no",
            locales: ["no"],
          },
        ]
      : undefined,
});

export const { Link, redirect, usePathname, useRouter } =
  createNavigation(routing);

export type Locale = (typeof routing.locales)[number];
export type Pathname = keyof typeof routing.pathnames;
// Pages without dynamic segments, e.g. for the menu
export type StaticPathname = Exclude<Pathname, `${string}[${string}`>;

// The path for a page in one language, e.g. "/contact" -> "/kontakt".
// params fill in dynamic segments, e.g. { service: "seo" }.
export const localizedPath = (
  pathname: string,
  locale: Locale,
  params: Record<string, string> = {}
) => {
  const target = routing.pathnames[pathname as Pathname];
  let path = !target
    ? pathname
    : typeof target === "string"
      ? target
      : target[locale];
  for (const [key, value] of Object.entries(params)) {
    path = path.replace(`[${key}]`, value);
  }
  return path;
};

export const servicePath = (service: string, locale: Locale) =>
  localizedPath("/services/[service]", locale, {
    service: serviceSlugs[service][locale],
  });

// "seo" (Norwegian slug) -> "SEO" (the key in the JSON files)
export const serviceFromSlug = (slug: string, locale: Locale) =>
  Object.keys(serviceSlugs).find((key) => serviceSlugs[key][locale] === slug);

export const landingPath = (landing: string, locale: Locale) =>
  localizedPath("/[landing]", locale, {
    landing: landingSlugs[landing][locale],
  });

// "nettsider-skien" -> "skien" (the key in the JSON files)
export const landingFromSlug = (slug: string, locale: Locale) =>
  Object.keys(landingSlugs).find((key) => landingSlugs[key][locale] === slug);
