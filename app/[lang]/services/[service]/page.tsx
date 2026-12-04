import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { getDictionary } from "@lib/get-dictionary";
import { faqJsonLd, jsonLdHtml, pageMetadata, servicePaths } from "@lib/seo";
import { serviceFromSlug, serviceSlugs, type Locale } from "@i18n/routing";
import { ThemedH2 } from "@components/atoms/ThemedText";
import type { DynamicPageProps } from "@app-types/PageProps";
import { HeroSection } from "../../sections/HeroSection";
import { ProblemSection } from "../../sections/ProblemSection";
import { DetailsSection } from "../../sections/DetailsSection";
import { PackagesPreviewSection } from "../../sections/PackagesPreviewSection";
import { FaqSection } from "../../sections/FaqSection";
import { FinalCtaSection } from "../../sections/FinalCtaSection";
import { ServiceCards } from "../sections/ServiceCards";

// Only the services in serviceSlugs exist, with the slug for each language
// (e.g. /tjenester/seo and /services/SEO). Anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams({
  params,
}: {
  params: { lang: string };
}) {
  return Object.values(serviceSlugs).map((slugs) => ({
    service: slugs[params.lang as Locale],
  }));
}

export async function generateMetadata({
  params,
}: DynamicPageProps): Promise<Metadata> {
  const { service, lang } = await params;
  const key = serviceFromSlug(service, lang);
  if (!key) notFound();
  const dictionary = await getDictionary(lang);
  return pageMetadata(
    lang,
    servicePaths(key),
    dictionary.metadata.serviceDetails[key]
  );
}

// Same structure as the landing pages: hero, problems, details, the
// packages that include the service, FAQ and links to the other services.
export default async function ServicePage({ params }: DynamicPageProps) {
  const { service, lang } = await params;
  setRequestLocale(lang);
  const key = serviceFromSlug(service, lang);
  if (!key) notFound();
  const dictionary = await getDictionary(lang);
  const shared = dictionary.servicePages;
  const item = dictionary.services[key];

  const hero = {
    ...item.hero,
    highlights: dictionary.home.hero.highlights,
    primaryCta: shared.primaryCta,
    secondaryCta: shared.secondaryCta,
  };
  const problems = { ...item.problems, solutionLabel: shared.solutionLabel };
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
  const otherServices = dictionary.service_card_section.cards.filter(
    (card) => card.service !== key
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdHtml(faqJsonLd(item.faq.items)) }}
      />
      <HeroSection
        content={hero}
        showcase={dictionary.caseStudies.items.bavakt.screenshots}
      />
      <ProblemSection content={problems} />
      <DetailsSection content={item.details} />
      <PackagesPreviewSection
        content={packagesIntro}
        packages={packages}
      />
      <FaqSection content={item.faq} />
      <section className="grid w-full gap-8 max-w-6xl">
        <ThemedH2 className="font-bold text-center">
          {shared.otherServicesTitle}
        </ThemedH2>
        <ServiceCards
          cards={otherServices}
          headingAs="h3"
        />
      </section>
      <FinalCtaSection content={dictionary.home.finalCta} />
    </>
  );
}
