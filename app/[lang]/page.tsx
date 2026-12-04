import type { Metadata } from "next";
import { getDictionary } from "@lib/get-dictionary";
import { faqJsonLd, jsonLdHtml, localizedPaths, pageMetadata } from "@lib/seo";
import type { PageProps } from "@app-types/PageProps";
import { setRequestLocale } from "next-intl/server";
import { HeroSection } from "./sections/HeroSection";
import { ProblemSection } from "./sections/ProblemSection";
import { PackagesPreviewSection } from "./sections/PackagesPreviewSection";
import { CaseStudyTeaserSection } from "./sections/CaseStudyTeaserSection";
import { ProcessSection } from "./sections/ProcessSection";
import { FaqSection } from "./sections/FaqSection";
import { FinalCtaSection } from "./sections/FinalCtaSection";
import { TestemonialsSection } from "./portfolio/sections/TestemonialsSection";

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const dictionary = await getDictionary(lang);
  return pageMetadata(lang, localizedPaths("/"), dictionary.metadata.home);
}

export default async function Home({ params }: PageProps) {
  const { lang } = await params;
  setRequestLocale(lang as any);
  const dictionary = await getDictionary(lang);
  const home = dictionary.home;

  // The home page shows a selection of the testimonials from the portfolio
  const allTestimonials = dictionary.portfolio.testimonials.testimonials;
  const testimonials = home.testimonials.ids
    .map((id: string) => allTestimonials.find((item) => item.id === id))
    .filter(Boolean);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdHtml(faqJsonLd(home.faq.items)) }}
      />
      <HeroSection
        content={home.hero}
        showcase={dictionary.caseStudies.items.bavakt.screenshots}
      />
      <ProblemSection content={home.problems} />
      <PackagesPreviewSection
        content={home.packagesPreview}
        packages={dictionary.packages}
      />
      <CaseStudyTeaserSection
        content={home.caseStudy}
        screenshot={dictionary.caseStudies.items.bavakt.screenshots[2]}
      />
      <ProcessSection content={home.process} />
      <TestemonialsSection
        content={{ sectionTitle: home.testimonials.title, testimonials }}
      />
      <FaqSection content={home.faq} />
      <FinalCtaSection content={home.finalCta} />
    </>
  );
}
