import type { MetadataRoute } from "next";
import { headers } from "next/headers";
import {
  languageAlternates,
  localeFromHost,
  sitePaths,
  siteUrls,
} from "@lib/seo";

// Each domain gets a sitemap with its own URLs, linked to the other language
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lang = localeFromHost((await headers()).get("host") ?? "");

  return sitePaths.map((path) => ({
    url: `${siteUrls[lang]}${path}`,
    alternates: { languages: languageAlternates(path) },
  }));
}
