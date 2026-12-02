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
import { ContactformSection } from "./components/ContactformSection";

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const dictionary = await getDictionary(lang);
  return pageMetadata(lang, localizedPaths("/contact"), dictionary.metadata.contact);
}

// The free website check is the main way to get in touch.
// Package buttons link here with ?pakke=<id> to preselect a package.
export default async function ContactPage({ params }: PageProps) {
  const { lang } = await params;
  setRequestLocale(lang);
  const dictionary = await getDictionary(lang);
  const content = dictionary.contactForm;
  const email = dictionary.business.email;
  const packages = dictionary.packages.items.map(({ id, name }) => ({
    id,
    name,
  }));

  return (
    <>
      <section className="grid w-full gap-4 pt-10 max-w-6xl sm:pt-16">
        <ThemedH1>{content.title}</ThemedH1>
        <ThemedPLarge className="max-w-3xl">{content.description}</ThemedPLarge>
      </section>

      <div className="grid items-start w-full gap-10 max-w-6xl lg:grid-cols-[2fr_3fr]">
        <section className="grid gap-6">
          <ThemedH3
            as="h2"
            className="font-bold">
            {content.stepsTitle}
          </ThemedH3>
          <ol className="grid gap-4">
            {content.steps.map((step: string, index: number) => (
              <li
                key={step}
                className="flex gap-4">
                <span
                  aria-hidden="true"
                  className="grid w-8 h-8 font-bold rounded-full shrink-0 place-items-center bg-light-violet text-light-snow dark:bg-dark-lavender dark:text-dark-midnight">
                  {index + 1}
                </span>
                <ThemedP>{step}</ThemedP>
              </li>
            ))}
          </ol>
          <ThemedP>
            {content.emailAlternative}{" "}
            <a
              href={`mailto:${email}`}
              data-track="Email click"
              data-track-location="contact_page"
              className="font-bold underline underline-offset-4 hover:no-underline text-light-violet dark:text-dark-lavender">
              {email}
            </a>
          </ThemedP>
        </section>

        <ContactformSection
          content={content}
          email={email}
          packages={packages}
        />
      </div>
    </>
  );
}
