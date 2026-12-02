import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { getDictionary } from "@lib/get-dictionary";
import { landingPaths, pageMetadata } from "@lib/seo";
import { landingFromSlug, landingSlugs, type Locale } from "@i18n/routing";
import { ThemedH2, ThemedPLarge } from "@components/atoms/ThemedText";
import { CheckIcon } from "@components/atoms/SvgIcons";
import { HeroSection } from "../sections/HeroSection";
import { ProblemSection } from "../sections/ProblemSection";
import { PackagesPreviewSection } from "../sections/PackagesPreviewSection";
import { CaseStudyTeaserSection } from "../sections/CaseStudyTeaserSection";
import { FinalCtaSection } from "../sections/FinalCtaSection";

type LandingPageProps = {
  params: Promise<{ lang: Locale; landing: string }>;
};

// Local landing pages for industries and places, e.g. /nettside-for-handverkere.
// Only the pages in landingSlugs exist. Anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams({
  params,
}: {
  params: { lang: string };
}) {
  return Object.values(landingSlugs).map((slugs) => ({
    landing: slugs[params.lang as Locale],
  }));
}

export async function generateMetadata({
  params,
}: LandingPageProps): Promise<Metadata> {
  const { lang, landing } = await params;
  const key = landingFromSlug(landing, lang);
  if (!key) notFound();
  const dictionary = await getDictionary(lang);
  return pageMetadata(
    lang,
    landingPaths(key),
    dictionary.landingPages.items[key].metadata
  );
}

export default async function LandingPage({ params }: LandingPageProps) {
  const { lang, landing } = await params;
  setRequestLocale(lang);
  const key = landingFromSlug(landing, lang);
  if (!key) notFound();
  const dictionary = await getDictionary(lang);
  const content = dictionary.landingPages;
  const item = content.items[key];

  // The sections are shared with the home page, with this page's own text
  const hero = {
    ...item.hero,
    highlights: dictionary.home.hero.highlights,
    primaryCta: content.primaryCta,
    secondaryCta: content.secondaryCta,
  };
  const problems = { ...item.problems, solutionLabel: content.solutionLabel };
  const packages = {
    ...dictionary.packages,
    items: item.packages.ids.map((id: string) =>
      dictionary.packages.items.find((pkg) => pkg.id === id)
    ),
  };
  const packagesIntro = {
    ...dictionary.home.packagesPreview,
    title: item.packages.title,
    subtitle: item.packages.subtitle,
  };

  return (
    <>
      <HeroSection content={hero} />
      <ProblemSection content={problems} />
      <section className="grid w-full gap-6 max-w-3xl">
        <ThemedH2 className="font-bold text-balance">
          {item.details.title}
        </ThemedH2>
        {item.details.paragraphs.map((paragraph: string) => (
          <ThemedPLarge key={paragraph}>{paragraph}</ThemedPLarge>
        ))}
        {item.details.points.length > 0 && (
          <ul className="grid gap-3 sm:grid-cols-2">
            {item.details.points.map((point: string) => (
              <li
                key={point}
                className="flex gap-2 text-light-obsidian dark:text-dark-ice">
                <CheckIcon />
                {point}
              </li>
            ))}
          </ul>
        )}
      </section>
      <PackagesPreviewSection
        content={packagesIntro}
        packages={packages}
      />
      <CaseStudyTeaserSection content={dictionary.home.caseStudy} />
      <FinalCtaSection content={dictionary.home.finalCta} />
    </>
  );
}
