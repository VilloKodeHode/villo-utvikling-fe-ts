import { ThemedH2, ThemedPLarge } from "@components/atoms/ThemedText";
import { CheckIcon } from "@components/atoms/SvgIcons";
import type { ComponentProps } from "@app-types/PageProps";

// A heading, a few paragraphs and an optional checklist.
// Used on the landing pages and the service pages.
export const DetailsSection = ({ content }: ComponentProps) => {
  return (
    <section className="grid w-full gap-6 max-w-3xl">
      <ThemedH2 className="font-bold text-balance">{content?.title}</ThemedH2>
      {content?.paragraphs.map((paragraph: string) => (
        <ThemedPLarge key={paragraph}>{paragraph}</ThemedPLarge>
      ))}
      {content && content.points.length > 0 && (
        <ul className="grid gap-3 sm:grid-cols-2">
          {content.points.map((point: string) => (
            <li
              key={point}
              className="flex gap-2 text-light-obsidian dark:text-dark-ice">
              <CheckIcon />
              {point}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};
