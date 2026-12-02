import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import type { PageProps } from "@app-types/PageProps";
import { getDictionary } from "@lib/get-dictionary";
import { localizedPaths, pageMetadata } from "@lib/seo";
import { PageHeaderSection } from "../sections/PageHeaderSection";
import { PackagesPreviewSection } from "../sections/PackagesPreviewSection";
import { FinalCtaSection } from "../sections/FinalCtaSection";
import { ServiceCards } from "./sections/ServiceCards";

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const dictionary = await getDictionary(lang);
  return pageMetadata(lang, localizedPaths("/services"), dictionary.metadata.services);
}

// All the services, then the packages they are part of
export default async function ServicesPage({ params }: PageProps) {
  const { lang } = await params;
  setRequestLocale(lang);
  const dictionary = await getDictionary(lang);
  const content = dictionary.service_card_section;

  return (
    <>
      <PageHeaderSection
        kicker={content.kicker}
        title={content.title}
        intro={content.subtitle}
      />
      <section className="w-full max-w-6xl">
        <ServiceCards cards={content.cards} />
      </section>
      <PackagesPreviewSection
        content={dictionary.home.packagesPreview}
        packages={dictionary.packages}
      />
      <FinalCtaSection content={dictionary.home.finalCta} />
    </>
  );
}
