import { Link } from "@i18n/routing";
import {
  ThemedH2,
  ThemedH4,
  ThemedP,
  ThemedPLarge,
} from "@components/atoms/ThemedText";
import { ArrowCTA } from "@components/atoms/Buttons";
import type { DictionaryContent } from "@app-types/PageProps";

// Short version of the packages page. The package data is shared with
// the full packages page ("packages" in the JSON files).
export const PackagesPreviewSection = ({
  content,
  packages,
}: {
  content: DictionaryContent;
  packages: DictionaryContent;
}) => {
  return (
    <section
      id="packages"
      className="grid w-full gap-8 max-w-6xl scroll-mt-8">
      <div className="grid gap-2 text-center">
        <ThemedH2 className="font-bold text-balance">{content.title}</ThemedH2>
        <ThemedPLarge>{content.subtitle}</ThemedPLarge>
      </div>
      {/* Equal columns for any number of packages (landing pages show 2 or 3) */}
      <ul className="grid gap-6 md:grid-flow-col md:auto-cols-fr">
        {packages.items.map((item) => (
          <li
            key={item.id}
            className="flex flex-col gap-3 p-6 rounded-lg glass-morphism-panel">
            <ThemedH4
              as="h3"
              className="font-bold">
              {item.name}
            </ThemedH4>
            <ThemedP>{item.description}</ThemedP>
            <dl className="grid gap-1 pt-3 mt-auto border-t border-light-dusk dark:border-dark-shadow text-light-obsidian dark:text-dark-ice">
              {item.priceOneTime && (
                <div className="flex justify-between gap-4">
                  <dt>{packages.priceOneTimeLabel}</dt>
                  <dd className="font-bold text-right">{item.priceOneTime}</dd>
                </div>
              )}
              {item.priceMonthly && (
                <div className="flex justify-between gap-4">
                  <dt>{packages.priceMonthlyLabel}</dt>
                  <dd className="font-bold text-right">{item.priceMonthly}</dd>
                </div>
              )}
            </dl>
          </li>
        ))}
      </ul>
      <Link
        href={content.href}
        className="justify-self-center rounded-full">
        <ArrowCTA>{content.cta}</ArrowCTA>
      </Link>
    </section>
  );
};
