import type { Metadata } from "next";
import { getDictionary } from "@lib/get-dictionary";
import { pageMetadata, servicePaths } from "@lib/seo";
import { serviceFromSlug, serviceSlugs, type Locale } from "@i18n/routing";
import { notFound } from "next/navigation";
import {
  ThemedH1,
  ThemedH2,
  ThemedH4,
  ThemedP,
  ThemedPLarge,
} from "@components/atoms/ThemedText";
import { noto_emoji } from "../../layout";
import type { DynamicPageProps } from "@app-types/PageProps";

import { setRequestLocale } from "next-intl/server";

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

export default async function Page({ params }: DynamicPageProps) {
  const { service, lang } = await params;
  setRequestLocale(lang as any);

  const key = serviceFromSlug(service, lang);
  if (!key) notFound();
  const dictionary = await getDictionary(lang);
  const content = dictionary.services[key];
  return (
    <>
      <section className="grid items-center max-w-6xl justify-center w-full min-h-[calc(100dvh-160px)]">
        <div className="h-full flex flex-col gap-2 md:gap-4">
          <ThemedH1>{content.top_title}</ThemedH1>
          <ThemedPLarge>{content.top_paragraph}</ThemedPLarge>
        </div>
      </section>
      <section data-scroll-target>
        <ThemedH2 className="mb-4 text-2xl font-bold text-center">
          {content.middle_title}
        </ThemedH2>
        <ul className="flex flex-wrap justify-center gap-8 ">
          {content.bullitins.map((item, index) => (
            <li
              className="hover:p-0.5 fade-on-hover m-0.5 hover:m-0 transition-all hover:scale-[1.02] rounded-xl animate-color-change"
              key={service + "bullitin" + index}>
              <div
                className={`relative group z-99 h-44 w-md shadow-sm sm:rounded-lg transition-all ease-linear md:mt-0 md:col-span-1 active:scale-[1.02] group cursor-default grid gap-2 min-h-[155px] bg-light-cloud group-hover:bg-light-mist dark:bg-dark-onyx dark:group-hover:bg-dark-shadow p-6 overflow-hidden`}>
                <div
                  aria-hidden="true"
                  className="absolute flex items-center justify-center w-1/3 h-full transition-all duration-200 ease-linear -translate-y-1/2 bg-gradient-to-r dark:from-dark-onyx dark:to-dark-storm opacity-10 -z-10 -right-24 group-hover:right-0 top-1/2 group-hover:opacity-100">
                  <p className={`${noto_emoji.className} text-8xl`}>
                    {item.icon}
                  </p>
                </div>
                <ThemedH4
                  as="h3"
                  className={`font-bold z-10 max-w-1/2 transition-colors dark:group-hover:text-dark-lavender ease-linear group-hover:text-light-violet`}>
                  {item.title}
                </ThemedH4>
                <ThemedP className="w-2/3">{item.description}</ThemedP>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <section className="grid gap-8">
        {content.bottom_paragraphs.map((paragraph, index) => (
          <ThemedP
            key={index}
            className="mb-4 text-lg max-w-3xl">
            {paragraph}
          </ThemedP>
        ))}
      </section>
    </>
  );
}
