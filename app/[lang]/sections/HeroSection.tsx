import { Link } from "@i18n/routing";
import { ThemedPLarge } from "@components/atoms/ThemedText";
import { CTAButton, ReadMoreButton } from "@components/atoms/Buttons";
import { CheckIcon } from "@components/atoms/SvgIcons";
import type { ComponentProps } from "@app-types/PageProps";

// The offer, price and CTA must be visible above the fold on mobile,
// so the hero only fills the screen from the sm breakpoint and up.
export const HeroSection = ({ content }: ComponentProps) => {
  return (
    <section className="grid items-center w-full max-w-6xl py-6 sm:py-0 sm:min-h-[calc(100dvh-160px)]">
      <div className="grid gap-4 sm:gap-8">
        <p className="font-bold text-light-violet dark:text-dark-lavender">
          {content?.kicker}
        </p>
        <h1 className="font-bold text-balance text-light-obsidian dark:text-dark-ice text-h4 leading-h4 sm:text-h3 sm:leading-h3 md:text-h2 md:leading-h2 xl:text-h1 xl:leading-h1">
          {content?.title}
        </h1>
        <ThemedPLarge className="max-w-3xl">{content?.subtitle}</ThemedPLarge>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
          <Link
            href="/contact"
            data-track="CTA click"
            data-track-location="hero"
            className="rounded-full">
            <CTAButton>{content?.primaryCta}</CTAButton>
          </Link>
          <a
            href="#packages"
            className="rounded-full">
            <ReadMoreButton>{content?.secondaryCta}</ReadMoreButton>
          </a>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {content?.highlights.map((highlight: string) => (
            <li
              key={highlight}
              className="flex gap-2 font-bold text-light-obsidian dark:text-dark-ice">
              <CheckIcon />
              {highlight}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
