import { ThemedH2, ThemedPLarge } from "@components/atoms/ThemedText";
import { ServiceCards } from "../../services/sections/ServiceCards";
import type { DictionaryContent } from "@app-types/PageProps";

// The service pages, offered as add-ons to the packages.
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
      <ServiceCards
        cards={cards.filter((card) => card.service !== "website")}
        headingAs="h3"
      />
    </section>
  );
};
