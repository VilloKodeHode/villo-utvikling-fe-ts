import type { Metadata } from "next";
import { getDictionary } from "@lib/get-dictionary";
import { localizedPaths, pageMetadata } from "@lib/seo";
import { setRequestLocale } from "next-intl/server";

import { EmploymentSection } from "./sections/EmploymentSection";
import { ClientsSection } from "./sections/ClientSection";
import type { PageProps } from "@app-types/PageProps";
import { IntroSection } from "@components/molecyles/Sections";
import { TestemonialsSection } from "./sections/TestemonialsSection";

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const dictionary = await getDictionary(lang);
  return pageMetadata(lang, localizedPaths("/portfolio"), dictionary.metadata.portfolio);
}

export default async function Home({ params }: PageProps) {
  const { lang } = await params;
  setRequestLocale(lang as any);
  const dictionary = await getDictionary(lang);
  const content = dictionary.portfolio;
  //TODO fix page layout here
  return (
    <>
      <IntroSection content={content} />
      <ClientsSection content={content.customer_projects} />
      <EmploymentSection content={content.employment} />
      <TestemonialsSection content={content.testimonials} />
    </>
  );
}
