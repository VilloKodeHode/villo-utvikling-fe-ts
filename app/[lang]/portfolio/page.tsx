import type { Metadata } from "next";
import { getDictionary } from "@lib/get-dictionary";
import { localizedPaths, pageMetadata } from "@lib/seo";
import { setRequestLocale } from "next-intl/server";

import type { PageProps } from "@app-types/PageProps";
import { ThemedH1, ThemedPLarge } from "@components/atoms/ThemedText";
import { CaseStudyTeaserSection } from "../sections/CaseStudyTeaserSection";
import { FinalCtaSection } from "../sections/FinalCtaSection";
import { ClientsSection } from "./sections/ClientSection";
import { TestemonialsSection } from "./sections/TestemonialsSection";
import { EmploymentSection } from "./sections/EmploymentSection";
import { LabSection } from "./sections/LabSection";

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const dictionary = await getDictionary(lang);
  return pageMetadata(lang, localizedPaths("/portfolio"), dictionary.metadata.portfolio);
}

// Client work first (case study, client projects, testimonials), then
// experience, and the personal experiments in the Lab at the bottom
export default async function PortfolioPage({ params }: PageProps) {
  const { lang } = await params;
  setRequestLocale(lang as any);
  const dictionary = await getDictionary(lang);
  const content = dictionary.portfolio;
  return (
    <>
      <section className="grid w-full gap-4 pt-10 max-w-6xl sm:pt-16">
        <ThemedH1>{content.title}</ThemedH1>
        <ThemedPLarge className="max-w-3xl">{content.description}</ThemedPLarge>
      </section>
      <CaseStudyTeaserSection content={dictionary.home.caseStudy} />
      <ClientsSection content={content.customer_projects} />
      <TestemonialsSection content={content.testimonials} />
      <EmploymentSection content={content.employment} />
      <LabSection content={content.lab} />
      <FinalCtaSection content={dictionary.home.finalCta} />
    </>
  );
}
