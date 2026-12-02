import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { getDictionary } from "@lib/get-dictionary";
import { localizedPaths, pageMetadata } from "@lib/seo";
import type { PageProps } from "@app-types/PageProps";
import { PageHeaderSection } from "../sections/PageHeaderSection";
import { PackageCards } from "./sections/PackageCards";
import { ComparisonTable } from "./sections/ComparisonTable";
import { AddOnsSection } from "./sections/AddOnsSection";
import { FinalCtaSection } from "../sections/FinalCtaSection";

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const dictionary = await getDictionary(lang);
  return pageMetadata(
    lang,
    localizedPaths("/packages"),
    dictionary.metadata.packages
  );
}

export default async function PackagesPage({ params }: PageProps) {
  const { lang } = await params;
  setRequestLocale(lang as any);
  const dictionary = await getDictionary(lang);
  const content = dictionary.packagesPage;

  return (
    <>
      <PageHeaderSection
        title={content.title}
        intro={content.description}
      />
      <PackageCards packages={dictionary.packages} />
      <ComparisonTable
        content={content.comparison}
        packages={dictionary.packages}
        notIncluded={content.notIncluded}
      />
      <AddOnsSection
        content={content.addOns}
        cards={dictionary.service_card_section.cards}
      />
      <FinalCtaSection content={dictionary.home.finalCta} />
    </>
  );
}
