import { ThemedH2, ThemedPLarge } from "@components/atoms/ThemedText";
import { ServiceCard } from "app/[lang]/services/sections/ServicePageContent";
import type { DictionaryContent } from "@app-types/PageProps";

// The existing service pages, offered as add-ons to the packages.
// "website" is left out, because that is what the packages are.
export const AddOnsSection = ({
  content,
  cards,
}: {
  content: DictionaryContent;
  cards: DictionaryContent[];
}) => {
  return (
    <section className="grid w-full gap-8 max-w-6xl">
      <div className="grid gap-2 text-center">
        <ThemedH2 className="font-bold">{content.title}</ThemedH2>
        <ThemedPLarge>{content.description}</ThemedPLarge>
      </div>
      <ul className="flex flex-wrap justify-center gap-4 md:gap-6">
        {cards
          .filter((card) => card.service !== "website")
          .map((card) => (
            <li key={card.service}>
              <ServiceCard
                title={card.title}
                text={card.text}
                service={card.service}
                buttonText={card.buttonText}
                headingAs="h3"
              />
            </li>
          ))}
      </ul>
    </section>
  );
};
