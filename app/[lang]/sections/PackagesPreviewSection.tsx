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
        {packages.items.map((item) => {
          // The main price is shown large: the one-time price, or the
          // monthly price for packages that only have that
          const prices = [
            [packages.priceOneTimeLabel, item.priceOneTime],
            [packages.priceMonthlyLabel, item.priceMonthly],
          ].filter(([, price]) => price);

          return (
            <li
              key={item.id}
              className="flex flex-col gap-3 p-6 rounded-2xl sm:p-7 glass-morphism-panel">
              <ThemedH4
                as="h3"
                className="font-bold">
                {item.name}
              </ThemedH4>
              <ThemedP className="text-light-charcoal dark:text-dark-glacier">
                {item.description}
              </ThemedP>
              <dl className="grid gap-2 pt-4 mt-auto border-t border-light-cloud dark:border-dark-slate text-light-obsidian dark:text-dark-ice">
                {prices.map(([label, price], index) =>
                  index === 0 ? (
                    <div key={label}>
                      <dt className="text-sm text-light-charcoal dark:text-dark-glacier">
                        {label}
                      </dt>
                      <dd className="font-bold text-h5 leading-h5 sm:text-h4 sm:leading-h4">
                        {price}
                      </dd>
                    </div>
                  ) : (
                    <div
                      key={label}
                      className="flex justify-between gap-4 text-sm">
                      <dt className="text-light-charcoal dark:text-dark-glacier">
                        {label}
                      </dt>
                      <dd className="font-semibold text-right">{price}</dd>
                    </div>
                  )
                )}
              </dl>
            </li>
          );
        })}
      </ul>
      <Link
        href={content.href}
        className="justify-self-center rounded-full">
        <ArrowCTA>{content.cta}</ArrowCTA>
      </Link>
    </section>
  );
};
