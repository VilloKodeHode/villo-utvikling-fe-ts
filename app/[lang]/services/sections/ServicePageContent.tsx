import { useLocale } from "next-intl";
import { ReadMoreButton } from "@components/atoms/Buttons";
import {
  ThemedH1,
  ThemedH3,
  ThemedH4,
  ThemedP,
} from "@components/atoms/ThemedText";
import type { ComponentPropsWithParams } from "@app-types/PageProps";
import { Link, serviceSlugs, type Locale } from "@i18n/routing";

export const ServicePageContent = ({
  content,
  id = "service_section",
}: ComponentPropsWithParams) => {
  return (
    <section
      id={id}
      className="w-full py-2">
      <div className="flex flex-col mx-auto md:gap-10 gap-6 max-w-7xl">
        <div className="grid gap-2">
          <ThemedH1 className="font-bold text-center">{content?.title}</ThemedH1>
          <ThemedH3
            as="p"
            className="text-center">
            {content?.subtitle}
          </ThemedH3>
        </div>
        <ul className="flex flex-wrap items-center justify-center gap-4 md:gap-6">
          {content?.cards?.map((item) => (
            <li key={item.title}>
              <ServiceCard
                title={item.title}
                text={item.text}
                service={item.service}
                buttonText={item.buttonText}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

// service is the key in serviceSlugs, e.g. "SEO" (-> /tjenester/seo on .no)
export const ServiceCard = ({
  title,
  text,
  service,
  buttonText,
  headingAs = "h2",
}: {
  title: string;
  text: string;
  service: string;
  buttonText: string;
  headingAs?: "h2" | "h3";
}) => {
  const locale = useLocale() as Locale;

  return (
    <Link
      href={{
        pathname: "/services/[service]",
        params: { service: serviceSlugs[service][locale] },
      }}
      className="block cursor-pointer rounded-sm">
      <div
        className={`relative z-[99] max-w-sm md:mt-0 md:col-span-1 group grid gap-2 min-h-[240px] p-6 glass-morphism interactive-box`}>
        <ThemedH4
          as={headingAs}
          className={`font-bold z-10 max-w-fit transition-colors dark:group-hover:text-dark-lavender ease-linear group-hover:text-light-violet`}>
          {title}
        </ThemedH4>
        <ThemedP>{text}</ThemedP>
        <ReadMoreButton className="self-end">{buttonText}</ReadMoreButton>
      </div>
    </Link>
  );
};
