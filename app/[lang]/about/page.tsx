import type { Metadata } from "next";
import Image from "next/image";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@i18n/routing";
import { getDictionary } from "@lib/get-dictionary";
import { localizedPaths, pageMetadata } from "@lib/seo";
import {
  ThemedH1,
  ThemedH2,
  ThemedH4,
  ThemedP,
  ThemedPLarge,
} from "@components/atoms/ThemedText";
import { ArrowCTA, CTAButton } from "@components/atoms/Buttons";
import type { PageProps } from "@app-types/PageProps";
import { FinalCtaSection } from "../sections/FinalCtaSection";
import { TestemonialsSection } from "../portfolio/sections/TestemonialsSection";

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const dictionary = await getDictionary(lang);
  return pageMetadata(lang, localizedPaths("/about"), dictionary.metadata.about);
}

// Who's behind Villo Utvikling, how I work (including that calls are
// planned ahead), background, tools and what clients say.
export default async function AboutPage({ params }: PageProps) {
  const { lang } = await params;
  setRequestLocale(lang);
  const dictionary = await getDictionary(lang);
  const content = dictionary.about;

  // Same selection of testimonials as the home page
  const allTestimonials = dictionary.portfolio.testimonials.testimonials;
  const testimonials = dictionary.home.testimonials.ids
    .map((id: string) => allTestimonials.find((item) => item.id === id))
    .filter(Boolean);

  return (
    <>
      <section className="grid items-center w-full gap-10 pt-10 max-w-6xl sm:pt-16 md:grid-cols-[3fr_2fr]">
        <div className="grid gap-4 sm:gap-6">
          <p className="font-bold text-light-violet dark:text-dark-lavender">
            {content.kicker}
          </p>
          <ThemedH1 className="text-balance">{content.title}</ThemedH1>
          {content.paragraphs.map((paragraph: string) => (
            <ThemedPLarge key={paragraph}>{paragraph}</ThemedPLarge>
          ))}
          <Link
            href="/contact"
            data-track="CTA click"
            data-track-location="about"
            className="rounded-full w-fit">
            <CTAButton>{dictionary.servicePages.primaryCta}</CTAButton>
          </Link>
        </div>
        <Image
          src={content.image}
          alt={content.imageAlt}
          width={800}
          height={1000}
          // The largest element on the page, so it loads first
          loading="eager"
          fetchPriority="high"
          sizes="(min-width: 768px) 440px, min(100vw, 448px)"
          className="object-cover object-[50%_20%] w-full max-w-md mx-auto rounded-lg aspect-4/5 md:max-w-none"
        />
      </section>

      <section className="grid w-full gap-8 max-w-6xl">
        <ThemedH2 className="font-bold text-center">
          {content.howIWork.title}
        </ThemedH2>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {content.howIWork.items.map((item) => (
            <li
              key={item.title}
              className="grid content-start gap-3 p-6 rounded-2xl glass-morphism-panel">
              <ThemedH4
                as="h3"
                className="font-bold">
                {item.title}
              </ThemedH4>
              <ThemedP>{item.text}</ThemedP>
            </li>
          ))}
        </ul>
      </section>

      <section className="grid w-full gap-6 max-w-3xl">
        <ThemedH2 className="font-bold">{content.background.title}</ThemedH2>
        {content.background.paragraphs.map((paragraph: string) => (
          <ThemedPLarge key={paragraph}>{paragraph}</ThemedPLarge>
        ))}
        <Link
          href="/portfolio"
          className="rounded-full w-fit">
          <ArrowCTA>{content.background.cta}</ArrowCTA>
        </Link>
      </section>

      <section className="grid w-full gap-8 max-w-6xl">
        <div className="grid gap-2 text-center">
          <ThemedH2 className="font-bold">{content.tools.title}</ThemedH2>
          <ThemedPLarge>{content.tools.intro}</ThemedPLarge>
        </div>
        <ul className="grid grid-cols-2 gap-4 sm:gap-6 sm:grid-cols-3 lg:grid-cols-5">
          {content.tools.items.map((tool) => (
            <li
              key={tool.name}
              className="grid content-start gap-3 p-4 rounded-2xl sm:p-6 glass-morphism-panel">
              {/* The tool's name is right below, so the logo is decorative */}
              <div className="grid h-16 rounded-lg place-items-center bg-light-snow/70 dark:bg-dark-ice/90">
                <Image
                  src={tool.logo}
                  alt=""
                  width={80}
                  height={80}
                  className="object-contain w-auto h-10"
                />
              </div>
              <ThemedH4
                as="h3"
                className="font-bold">
                {tool.name}
              </ThemedH4>
              <ThemedP>{tool.text}</ThemedP>
            </li>
          ))}
        </ul>
      </section>

      <TestemonialsSection
        content={{ sectionTitle: dictionary.home.testimonials.title, testimonials }}
      />
      <FinalCtaSection content={dictionary.home.finalCta} />
    </>
  );
}
