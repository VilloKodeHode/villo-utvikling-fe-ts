import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { getDictionary } from "@lib/get-dictionary";
import { localizedPaths, pageMetadata } from "@lib/seo";
import type { PageProps } from "@app-types/PageProps";
import { ThemedH1, ThemedPLarge } from "@components/atoms/ThemedText";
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
      <section className="grid w-full gap-4 pt-10 max-w-6xl sm:pt-16">
        <ThemedH1>{content.title}</ThemedH1>
        <ThemedPLarge className="max-w-3xl">{content.description}</ThemedPLarge>
      </section>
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
