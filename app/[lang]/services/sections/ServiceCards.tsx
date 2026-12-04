import { useLocale } from "next-intl";
import { Link, serviceSlugs, type Locale } from "@i18n/routing";
import { ThemedH4, ThemedP } from "@components/atoms/ThemedText";
import { ReadMoreButton } from "@components/atoms/Buttons";
import type { DictionaryContent } from "@app-types/PageProps";

// One card per service, linking to its page. The whole card is the link.
// "service" is the key in serviceSlugs, e.g. "SEO" (-> /tjenester/seo on .no)
export const ServiceCards = ({
  cards,
  headingAs = "h2",
}: {
  cards: DictionaryContent[];
  headingAs?: "h2" | "h3";
}) => {
  const locale = useLocale() as Locale;

  // Four cards in one row instead of three and one alone below
  const columns = cards.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3";

  return (
    <ul className={`grid w-full gap-6 sm:grid-cols-2 ${columns}`}>
      {cards.map((card) => (
        <li key={card.service}>
          <Link
            href={{
              pathname: "/services/[service]",
              params: { service: serviceSlugs[card.service][locale] },
            }}
            className="flex flex-col h-full gap-3 p-6 transition-colors rounded-2xl group glass-morphism-panel hover:border-light-violet dark:hover:border-dark-lavender">
            {card.tag && (
              <p className="text-sm font-bold text-light-violet dark:text-dark-lavender">
                {card.tag}
              </p>
            )}
            <ThemedH4
              as={headingAs}
              className="font-bold transition-colors group-hover:text-light-violet dark:group-hover:text-dark-lavender">
              {card.title}
            </ThemedH4>
            <ThemedP className="grow">{card.text}</ThemedP>
            <ReadMoreButton className="mt-2">{card.buttonText}</ReadMoreButton>
          </Link>
        </li>
      ))}
    </ul>
  );
};
