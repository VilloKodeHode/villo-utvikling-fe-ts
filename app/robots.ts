import type { MetadataRoute } from "next";
import { headers } from "next/headers";
import { siteUrls } from "@i18n/routing";
import { localeFromHost } from "@lib/seo";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const lang = localeFromHost((await headers()).get("host") ?? "");

  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${siteUrls[lang]}/sitemap.xml`,
  };
}
