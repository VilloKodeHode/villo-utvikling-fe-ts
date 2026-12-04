import { ThemedH2, ThemedP } from "@components/atoms/ThemedText";
import { ChevronDownIcon } from "@components/atoms/SvgIcons";
import type { ComponentProps } from "@app-types/PageProps";

// Native <details> works with keyboard and screen readers without any JS.
// The FAQPage JSON-LD for these questions is added by the page (home and
// the service pages).
export const FaqSection = ({ content }: ComponentProps) => {
  return (
    <section className="grid w-full gap-8 max-w-3xl">
      <ThemedH2 className="font-bold text-center">{content?.title}</ThemedH2>
      <div className="grid gap-4">
        {content?.items.map((item) => (
          <details
            key={item.question}
            className="rounded-2xl group glass-morphism-panel">
            <summary className="flex items-center justify-between gap-4 p-5 font-bold rounded-2xl cursor-pointer list-none [&::-webkit-details-marker]:hidden text-light-obsidian dark:text-dark-ice hover:text-light-violet dark:hover:text-dark-lavender focus-visible:outline-2 focus-visible:outline-light-violet dark:focus-visible:outline-dark-lavender">
              {item.question}
              <ChevronDownIcon className="transition-transform group-open:rotate-180" />
            </summary>
            <ThemedP className="px-5 pb-5">{item.answer}</ThemedP>
          </details>
        ))}
      </div>
    </section>
  );
};
