import type { Metadata } from "next";
import {
  caseStudySlugs,
  landingPath,
  landingSlugs,
  localizedPath,
  serviceSlugs,
  servicePath,
  siteUrls,
  type Locale,
  type Pathname,
} from "@i18n/routing";

// The path of one page in each language, e.g. { no: "/kontakt", en: "/contact" }
type LocalizedPaths = Record<Locale, string>;

export const localizedPaths = (pathname: Pathname): LocalizedPaths => ({
  no: localizedPath(pathname, "no"),
  en: localizedPath(pathname, "en"),
});

export const servicePaths = (service: string): LocalizedPaths => ({
  no: servicePath(service, "no"),
  en: servicePath(service, "en"),
});

export const caseStudyPaths = (slug: string): LocalizedPaths => ({
  no: localizedPath("/portfolio/[slug]", "no", { slug }),
  en: localizedPath("/portfolio/[slug]", "en", { slug }),
});

export const landingPaths = (landing: string): LocalizedPaths => ({
  no: landingPath(landing, "no"),
  en: landingPath(landing, "en"),
});

// Every indexable page. Add new routes here so they get into the sitemap.
const staticPages: Pathname[] = [
  "/",
  "/packages",
  "/services",
  "/portfolio",
  "/about",
  "/contact",
  "/privacy",
];

export const sitePages: LocalizedPaths[] = [
  ...staticPages.map(localizedPaths),
  ...Object.keys(serviceSlugs).map(servicePaths),
  ...caseStudySlugs.map(caseStudyPaths),
  ...Object.keys(landingSlugs).map(landingPaths),
];

// Full URL. The home page is the bare domain, without a trailing slash.
export const pageUrl = (locale: Locale, path: string) =>
  `${siteUrls[locale]}${path === "/" ? "" : path}`;

const ogImage = {
  url: "/images/logo/Villo_Utvikling_full-Logo.jpg",
  width: 1600,
  height: 630,
  alt: "Villo Utvikling",
  type: "image/jpeg",
};

export const localeFromHost = (host: string): Locale =>
  host.includes("villoutvikling.com") ? "en" : "no";

export const languageAlternates = (paths: LocalizedPaths) => ({
  nb: pageUrl("no", paths.no),
  no: pageUrl("no", paths.no),
  en: pageUrl("en", paths.en),
  "x-default": pageUrl("no", paths.no),
});

export const pageMetadata = (
  lang: Locale,
  paths: LocalizedPaths,
  { title, description }: { title: string; description: string }
): Metadata => {
  const url = pageUrl(lang, paths[lang]);

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: languageAlternates(paths),
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "Villo Utvikling",
      locale: lang === "no" ? "nb_NO" : "en_US",
      alternateLocale: lang === "no" ? "en_US" : "nb_NO",
      type: "website",
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage.url],
    },
  };
};

// For <script type="application/ld+json">. Escapes "<" so the content
// can't close the script tag.
export const jsonLdHtml = (data: object) =>
  JSON.stringify(data).replace(/</g, "\\u003c");

export const faqJsonLd = (
  items: { question: string; answer: string }[]
) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
});

export const businessJsonLd = (lang: Locale, business: any) => ({
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${siteUrls.no}/#business`,
  name: business.name,
  description: business.description,
  url: siteUrls[lang],
  logo: `${siteUrls[lang]}${ogImage.url}`,
  image: `${siteUrls[lang]}${ogImage.url}`,
  email: business.email,
  telephone: business.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: business.streetAddress,
    postalCode: business.postalCode,
    addressLocality: business.locality,
    addressRegion: business.region,
    addressCountry: "NO",
  },
  areaServed: business.areaServed.map((name: string) => ({
    "@type": "AdministrativeArea",
    name,
  })),
  founder: { "@type": "Person", name: business.founder },
  sameAs: business.sameAs,
});
