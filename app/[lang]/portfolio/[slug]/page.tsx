import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { getDictionary } from "@lib/get-dictionary";
import { caseStudyPaths, pageMetadata } from "@lib/seo";
import { caseStudySlugs, Link, type Locale } from "@i18n/routing";
import {
  ThemedH3,
  ThemedP,
  ThemedPLarge,
} from "@components/atoms/ThemedText";
import { ExternalCTA } from "@components/atoms/Buttons";
import { CheckIcon } from "@components/atoms/SvgIcons";
import { FinalCtaSection } from "../../sections/FinalCtaSection";

type CaseStudyPageProps = {
  params: Promise<{ lang: Locale; slug: string }>;
};

type Screenshot = {
  src: string;
  width: number;
  height: number;
  device: "desktop" | "mobile";
  alt: string;
  caption: string;
};

// Only the case studies in caseStudySlugs exist. Anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudySlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { lang, slug } = await params;
  const dictionary = await getDictionary(lang);
  const item = dictionary.caseStudies.items[slug];
  if (!item) notFound();
  return pageMetadata(lang, caseStudyPaths(slug), item.metadata);
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { lang, slug } = await params;
  setRequestLocale(lang);
  const dictionary = await getDictionary(lang);
  const content = dictionary.caseStudies;
  const item = content.items[slug];
  if (!item) notFound();

  const facts = [
    [content.clientLabel, item.client],
    [content.industryLabel, item.industry],
    [content.locationLabel, item.location],
    [content.deliveredLabel, item.delivered],
    [content.techLabel, item.tech],
  ];

  return (
    <>
      <article className="grid w-full gap-12 pt-10 max-w-6xl sm:gap-20 sm:pt-16">
        <header className="grid gap-6">
          <Link
            href="/portfolio"
            className="font-bold underline w-fit text-light-violet underline-offset-4 hover:no-underline dark:text-dark-lavender">
            <span aria-hidden="true">← </span>
            {content.backLink}
          </Link>
          <div className="grid gap-4">
            <p className="font-bold text-light-violet dark:text-dark-lavender">
              {item.label}
            </p>
            <h1 className="font-bold text-balance text-light-obsidian dark:text-dark-ice text-h4 leading-h4 sm:text-h3 sm:leading-h3 md:text-h2 md:leading-h2">
              {item.title}
            </h1>
            <ThemedPLarge className="max-w-3xl">{item.intro}</ThemedPLarge>
          </div>
          <dl className="grid grid-cols-2 gap-4 p-6 rounded-2xl glass-morphism-panel lg:grid-cols-5">
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt className="text-sm text-light-charcoal dark:text-dark-glacier">
                  {label}
                </dt>
                <dd className="font-bold text-light-obsidian dark:text-dark-ice">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full w-fit">
            <ExternalCTA>
              {content.visitSite}
              <span className="sr-only"> ({content.newTab})</span>
            </ExternalCTA>
          </a>
        </header>

        <section className="grid gap-6">
          <ThemedH3
            as="h2"
            className="font-bold">
            {content.screenshotsTitle}
          </ThemedH3>
          {/* Computer screenshots take three columns and phone screenshots one */}
          <div className="grid items-start gap-6 md:grid-cols-4">
            {item.screenshots.map((shot: Screenshot) => (
              <figure
                key={shot.src}
                className={`grid gap-2 ${
                  shot.device === "mobile"
                    ? "w-full max-w-64 justify-self-center md:max-w-none md:col-span-1"
                    : "md:col-span-3"
                }`}>
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  width={shot.width}
                  height={shot.height}
                  sizes={
                    shot.device === "mobile"
                      ? "(min-width: 768px) 25vw, 256px"
                      : "(min-width: 1152px) 864px, (min-width: 768px) 75vw, 100vw"
                  }
                  className="w-full h-auto border rounded-lg shadow-lg border-light-dusk dark:border-dark-shadow"
                />
                <figcaption className="text-sm text-center text-light-charcoal dark:text-dark-glacier">
                  {shot.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* The challenge, result and quote are left out until they are written */}
        <div
          className={`grid gap-6 ${item.problem ? "md:grid-cols-2" : ""}`}>
          {item.problem && (
            <section className="grid content-start gap-3 p-6 rounded-2xl glass-morphism-panel">
              <ThemedH3
                as="h2"
                className="font-bold">
                {content.problemTitle}
              </ThemedH3>
              <ThemedP>{item.problem}</ThemedP>
            </section>
          )}
          <section className="grid content-start gap-3 p-6 rounded-2xl glass-morphism-panel">
            <ThemedH3
              as="h2"
              className="font-bold">
              {content.solutionTitle}
            </ThemedH3>
            <ThemedP>{item.solution}</ThemedP>
          </section>
        </div>

        <section className="grid gap-4">
          <ThemedH3
            as="h2"
            className="font-bold">
            {content.builtTitle}
          </ThemedH3>
          <ul className="grid gap-3 sm:grid-cols-2">
            {item.built.map((point: string) => (
              <li
                key={point}
                className="flex gap-2 text-light-obsidian dark:text-dark-ice">
                <CheckIcon />
                {point}
              </li>
            ))}
          </ul>
        </section>

        {item.result && (
          <section className="grid gap-3">
            <ThemedH3
              as="h2"
              className="font-bold">
              {content.resultTitle}
            </ThemedH3>
            <ThemedPLarge className="max-w-3xl">{item.result}</ThemedPLarge>
          </section>
        )}

        {/* The quote, or "coming soon" while waiting for the client's text */}
        {(item.testimonial?.quote || item.testimonial?.comingSoon) && (
          <section className="grid gap-4">
            <ThemedH3
              as="h2"
              className="font-bold">
              {content.testimonialTitle}
            </ThemedH3>
            {item.testimonial.quote ? (
              <figure className="grid gap-4 p-6 rounded-2xl sm:p-10 glass-morphism-panel">
                <blockquote>
                  <ThemedPLarge className="italic">
                    {item.testimonial.quote}
                  </ThemedPLarge>
                </blockquote>
                <figcaption className="text-light-obsidian dark:text-dark-ice">
                  <span className="font-bold">{item.testimonial.person}</span>,{" "}
                  {item.testimonial.personTitle}
                </figcaption>
              </figure>
            ) : (
              <ThemedP className="p-6 italic rounded-2xl sm:p-10 glass-morphism-panel">
                {content.testimonialComingSoon}
              </ThemedP>
            )}
          </section>
        )}
      </article>
      <FinalCtaSection content={dictionary.home.finalCta} />
    </>
  );
}
