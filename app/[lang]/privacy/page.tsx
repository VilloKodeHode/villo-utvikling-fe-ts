import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import type { PageProps } from "@app-types/PageProps";
import { getDictionary } from "@lib/get-dictionary";
import { localizedPaths, pageMetadata } from "@lib/seo";
import {
  ThemedH1,
  ThemedH3,
  ThemedP,
  ThemedPLarge,
} from "@components/atoms/ThemedText";

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const dictionary = await getDictionary(lang);
  return pageMetadata(lang, localizedPaths("/privacy"), dictionary.metadata.privacy);
}

export default async function PrivacyPage({ params }: PageProps) {
  const { lang } = await params;
  setRequestLocale(lang);
  const dictionary = await getDictionary(lang);
  const content = dictionary.privacy;
  const business = dictionary.business;
  const linkStyle =
    "font-bold underline underline-offset-4 hover:no-underline text-light-violet dark:text-dark-lavender";

  return (
    <article className="grid w-full gap-10 pt-10 max-w-3xl sm:pt-16">
      <header className="grid gap-4">
        <ThemedH1>{content.title}</ThemedH1>
        <ThemedPLarge>{content.intro}</ThemedPLarge>
        <p className="text-sm text-light-charcoal dark:text-dark-glacier">
          {content.updated}
        </p>
      </header>

      <section className="grid gap-3">
        <ThemedH3
          as="h2"
          className="font-bold">
          {content.controllerTitle}
        </ThemedH3>
        <ThemedP>
          {content.controllerText}{" "}
          <a
            href={`mailto:${business.email}`}
            className={linkStyle}>
            {business.email}
          </a>
          .
        </ThemedP>
        <address className="not-italic">
          <ThemedP>
            {business.name}, {business.streetAddress}, {business.postalCode}{" "}
            {business.locality}
          </ThemedP>
        </address>
      </section>

      {content.sections.map((section) => (
        <section
          key={section.title}
          className="grid gap-3">
          <ThemedH3
            as="h2"
            className="font-bold">
            {section.title}
          </ThemedH3>
          {section.paragraphs.map((paragraph: string) => (
            <ThemedP key={paragraph}>{paragraph}</ThemedP>
          ))}
        </section>
      ))}
    </article>
  );
}
