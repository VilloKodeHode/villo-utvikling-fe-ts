import { ThemedH2, ThemedH4 } from "@components/atoms/ThemedText";
import { CheckIcon } from "@components/atoms/SvgIcons";
import type { DictionaryContent } from "@app-types/PageProps";

type CellValue = string | boolean;

// true = included (✓), false or "" = not included (–), text is shown as is
const Cell = ({
  value,
  content,
}: {
  value: CellValue;
  content: DictionaryContent;
}) => {
  if (value === true) {
    return (
      <span className="inline-flex justify-center">
        <CheckIcon />
        <span className="sr-only">{content.included}</span>
      </span>
    );
  }
  if (value === false || value === "") {
    return (
      <>
        <span aria-hidden="true">–</span>
        <span className="sr-only">{content.notIncluded}</span>
      </>
    );
  }
  return <>{value}</>;
};

export const ComparisonTable = ({
  content,
  packages,
  notIncluded,
}: {
  content: DictionaryContent;
  packages: DictionaryContent;
  notIncluded: DictionaryContent;
}) => {
  const items = packages.items;
  // Delivery time and prices come from the package data, so they are
  // only written once in the JSON files
  const valuesFor = (field: string) =>
    Object.fromEntries(items.map((item) => [item.id, item[field]]));
  const rows = [
    ...content.rows,
    { feature: packages.deliveryTimeLabel, values: valuesFor("deliveryTime") },
    { feature: packages.priceOneTimeLabel, values: valuesFor("priceOneTime") },
    { feature: packages.priceMonthlyLabel, values: valuesFor("priceMonthly") },
    {
      feature: packages.priceOneTimeOnlyLabel,
      values: valuesFor("priceOneTimeOnly"),
    },
  ];

  return (
    <section className="grid w-full gap-6 max-w-6xl">
      <ThemedH2 className="font-bold text-center">{content.title}</ThemedH2>

      {/* Scrolls sideways on small screens. Focusable so keyboard users can scroll it. */}
      <p
        aria-hidden="true"
        className="-mb-3 text-sm text-center sm:hidden text-light-charcoal dark:text-dark-glacier">
        {content.scrollHint}
      </p>
      <div
        role="region"
        aria-label={content.scrollLabel}
        tabIndex={0}
        className="overflow-x-auto rounded-2xl glass-morphism-panel focus-visible:outline-2 focus-visible:outline-light-violet dark:focus-visible:outline-dark-lavender">
        <table className="w-full min-w-[560px] border-collapse text-left text-light-obsidian dark:text-dark-ice">
          <caption className="sr-only">{content.caption}</caption>
          <thead>
            <tr className="border-b border-light-dusk dark:border-dark-shadow">
              <th
                scope="col"
                className="p-4">
                {content.featureColumn}
              </th>
              {items.map((item) => (
                <th
                  key={item.id}
                  scope="col"
                  className="p-4 text-center">
                  {item.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr
                key={row.feature}
                className="border-b border-light-dusk dark:border-dark-shadow last:border-0">
                <th
                  scope="row"
                  className="p-4 font-normal">
                  {row.feature}
                </th>
                {items.map((item) => (
                  <td
                    key={item.id}
                    className="p-4 text-center">
                    <Cell
                      value={row.values[item.id]}
                      content={content}
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid gap-2 p-6 rounded-2xl glass-morphism-panel">
        <ThemedH4
          as="h3"
          className="font-bold">
          {notIncluded.title}
        </ThemedH4>
        <ul className="grid gap-1 pl-5 list-disc text-light-obsidian dark:text-dark-ice">
          {notIncluded.items.map((item: string) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </section>
  );
};
