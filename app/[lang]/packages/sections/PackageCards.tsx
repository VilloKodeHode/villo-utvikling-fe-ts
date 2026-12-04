import { Link } from "@i18n/routing";
import { ThemedH3, ThemedP } from "@components/atoms/ThemedText";
import { CTAButton } from "@components/atoms/Buttons";
import { CheckIcon } from "@components/atoms/SvgIcons";
import type { DictionaryContent } from "@app-types/PageProps";

// One card per package. The CTA opens the contact form with the package
// preselected (/kontakt?pakke=start).
export const PackageCards = ({ packages }: { packages: DictionaryContent }) => {
  return (
    <section className="w-full max-w-6xl">
      <ul className="grid gap-6 lg:grid-cols-3">
        {packages.items.map((item) => (
          <li
            key={item.id}
            id={item.id}
            className="flex flex-col gap-5 p-6 rounded-2xl sm:p-8 glass-morphism-panel scroll-mt-8">
            <div className="grid gap-2">
              <ThemedH3
                as="h2"
                className="font-bold">
                {item.name}
              </ThemedH3>
              <ThemedP>{item.description}</ThemedP>
            </div>

            <dl className="grid gap-1 py-3 border-y border-light-dusk dark:border-dark-shadow text-light-obsidian dark:text-dark-ice">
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
              {/* The alternative: a higher one-time price with no monthly plan */}
              {item.priceOneTimeOnly && (
                <div className="flex justify-between gap-4 text-sm">
                  <dt>{packages.priceOneTimeOnlyLabel}</dt>
                  <dd className="text-right whitespace-nowrap">
                    {item.priceOneTimeOnly}
                  </dd>
                </div>
              )}
              {item.deliveryTime && (
                <div className="flex justify-between gap-4">
                  <dt>{packages.deliveryTimeLabel}</dt>
                  <dd className="font-bold text-right">{item.deliveryTime}</dd>
                </div>
              )}
            </dl>

            <div className="grid gap-1">
              <p className="font-bold text-light-obsidian dark:text-dark-ice">
                {packages.forWhoLabel}
              </p>
              <ThemedP>{item.forWho}</ThemedP>
            </div>

            <div className="grid gap-2">
              <p className="font-bold text-light-obsidian dark:text-dark-ice">
                {packages.includedLabel}
              </p>
              <ul className="grid gap-2">
                {item.included.map((included: string) => (
                  <li
                    key={included}
                    className="flex gap-2 text-light-obsidian dark:text-dark-ice">
                    <CheckIcon />
                    {included}
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href={{ pathname: "/contact", query: { pakke: item.id } }}
              data-track="Package selected"
              data-track-package={item.id}
              className="mt-auto rounded-full w-fit">
              <CTAButton>{item.cta}</CTAButton>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
};
