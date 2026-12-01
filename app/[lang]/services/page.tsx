import type { Metadata } from "next";
import { ServicePageContent } from "./sections/ServicePageContent";
import { setRequestLocale } from "next-intl/server";
import type { PageProps } from "@app-types/PageProps";
import { getDictionary } from "@lib/get-dictionary";
import { localizedPaths, pageMetadata } from "@lib/seo";

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const dictionary = await getDictionary(lang);
  return pageMetadata(lang, localizedPaths("/services"), dictionary.metadata.services);
}

export default async function Home({ params }: PageProps) {
  const { lang } = await params;
  setRequestLocale(lang as any);
  const dictionary = await getDictionary(lang);
  return (
    <div className="grid items-center justify-center w-full min-h-[calc(100dvh-160px)]">
      <ServicePageContent
        content={dictionary.service_card_section}
        params={{ lang }}
      />
    </div>
  );
}
