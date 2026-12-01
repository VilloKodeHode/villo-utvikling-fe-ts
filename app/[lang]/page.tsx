import type { Metadata } from "next";
import { getDictionary } from "@lib/get-dictionary";
import { pageMetadata } from "@lib/seo";
import type { PageProps } from "@app-types/PageProps";
import { HeroSection } from "./sections/HeroSection";
import { ShowcaseSection } from "./sections/ShowcaseSection";
import { ServicePageContent } from "app/[lang]/services/sections/ServicePageContent";
import { setRequestLocale } from "next-intl/server";

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const dictionary = await getDictionary(lang);
  return pageMetadata(lang, "", dictionary.metadata.home);
}

export default async function Home({ params }: PageProps) {
  const { lang } = await params;
  setRequestLocale(lang as any);
  const dictionary = await getDictionary(lang);

  return (
    <>
      <HeroSection
        params={{ lang }}
        content={dictionary.heroSection}
      />
      <ShowcaseSection content={dictionary.showCaseList} />
      <ServicePageContent
        showOnScroll
        content={dictionary.service_card_section}
        params={{ lang }}
      />
    </>
  );
}
