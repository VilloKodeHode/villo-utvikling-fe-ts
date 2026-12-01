import type { Metadata } from "next";
import type { Locale } from "@i18n/routing";
import noMessages from "../messages/no.json";

// Each language lives on its own domain (see i18n/routing.ts)
export const siteUrls = {
  no: "https://www.villoutvikling.no",
  en: "https://www.villoutvikling.com",
};

export const serviceSlugs = Object.keys(noMessages.services);

// Every indexable page. Add new routes here so they get into the sitemap.
export const sitePaths = [
  "",
  "/about",
  "/services",
  ...serviceSlugs.map((slug) => `/services/${slug}`),
  "/portfolio",
  "/contact",
];

const ogImage = {
  url: "/images/logo/Villo_Utvikling_full-Logo.jpg",
  width: 1600,
  height: 630,
  alt: "Villo Utvikling",
  type: "image/jpeg",
};

export const localeFromHost = (host: string): Locale =>
  host.includes("villoutvikling.com") ? "en" : "no";

export const languageAlternates = (path: string) => ({
  nb: `${siteUrls.no}${path}`,
  no: `${siteUrls.no}${path}`,
  en: `${siteUrls.en}${path}`,
  "x-default": `${siteUrls.no}${path}`,
});

export const pageMetadata = (
  lang: Locale,
  path: string,
  { title, description }: { title: string; description: string }
): Metadata => {
  const url = `${siteUrls[lang]}${path}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: languageAlternates(path),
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
