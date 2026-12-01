import type { MetadataRoute } from "next";
import { headers } from "next/headers";
import {
  languageAlternates,
  localeFromHost,
  pageUrl,
  sitePages,
} from "@lib/seo";

// Each domain gets a sitemap with its own URLs, linked to the other language
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lang = localeFromHost((await headers()).get("host") ?? "");

  return sitePages.map((paths) => ({
    url: pageUrl(lang, paths[lang]),
    alternates: { languages: languageAlternates(paths) },
  }));
}
