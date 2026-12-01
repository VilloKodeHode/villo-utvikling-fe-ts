import type { Metadata } from "next";
import { getDictionary } from "@lib/get-dictionary";
import { localizedPaths, pageMetadata } from "@lib/seo";
import { setRequestLocale } from "next-intl/server";
import {
  AltIntroSection,
  TextAndImageSection,
} from "@components/molecyles/Sections";
import { SkillsSection } from "./sections/SkillsSection";
import { ProjectSection } from "./sections/ProjectSection";
import type { PageProps } from "@app-types/PageProps";

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const dictionary = await getDictionary(lang);
  return pageMetadata(lang, localizedPaths("/about"), dictionary.metadata.about);
}

export default async function Home({ params }: PageProps) {
  const { lang } = await params;
  setRequestLocale(lang as any);
  const dictionary = await getDictionary(lang);
  return (
    <>
      <AltIntroSection content={dictionary.companyInfo} />
      <TextAndImageSection content={dictionary.introInfo} />
      <SkillsSection content={dictionary.skills} />
      <ProjectSection content={dictionary.personal_projects} />
    </>
  );
}
