import Image from "next/image";
import { Link } from "@i18n/routing";
import { ThemedPLarge } from "@components/atoms/ThemedText";
import { CTAButton, ReadMoreButton } from "@components/atoms/Buttons";
import { CheckIcon } from "@components/atoms/SvgIcons";
import type { ComponentProps, DictionaryContent } from "@app-types/PageProps";

// The offer, price and CTA must be visible above the fold on mobile,
// so the hero only fills the screen from the sm breakpoint and up.
// showcase: client screenshots (desktop first, then mobile) shown next to
// the text on large screens. They come from a case study in the JSON files.
export const HeroSection = ({
  content,
  showcase,
}: ComponentProps & { showcase?: DictionaryContent[] }) => {
  const [desktop, mobile] = showcase ?? [];

  return (
    <section className="grid items-center w-full gap-12 max-w-6xl py-6 sm:py-0 sm:min-h-[calc(100dvh-4.5rem)] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
      <div className="grid gap-4 sm:gap-7">
        <p className="font-bold text-light-violet dark:text-dark-lavender">
          {content?.kicker}
        </p>
        <h1 className="font-bold text-balance text-light-obsidian dark:text-dark-ice text-h4 leading-h4 sm:text-h3 sm:leading-h3 md:text-h2 md:leading-h2 lg:text-[2.75rem] lg:leading-[3.25rem] xl:text-h2 xl:leading-h2">
          {content?.title}
        </h1>
        <ThemedPLarge className="max-w-2xl">{content?.subtitle}</ThemedPLarge>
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
              className="flex gap-2 text-sm font-semibold sm:text-p text-light-obsidian dark:text-dark-ice">
              <CheckIcon />
              {highlight}
            </li>
          ))}
        </ul>
      </div>

      {desktop && mobile && (
        <div className="relative hidden pb-10 pl-8 lg:block">
          {/* A soft glow behind the screenshots */}
          <div
            aria-hidden="true"
            className="absolute rounded-full inset-8 -z-10 blur-3xl bg-light-lavender/35 dark:bg-dark-deep-violet/30"
          />
          {/* Browser window */}
          <div className="overflow-hidden border shadow-2xl rounded-xl border-light-cloud bg-light-paper shadow-light-violet/20 dark:border-dark-shadow dark:bg-dark-onyx dark:shadow-black/40">
            <div
              aria-hidden="true"
              className="flex gap-1.5 px-3 py-2.5 border-b border-light-cloud dark:border-dark-shadow">
              <span className="w-2.5 h-2.5 rounded-full bg-light-fog dark:bg-dark-shadow" />
              <span className="w-2.5 h-2.5 rounded-full bg-light-fog dark:bg-dark-shadow" />
              <span className="w-2.5 h-2.5 rounded-full bg-light-fog dark:bg-dark-shadow" />
            </div>
            <Image
              src={desktop.src}
              alt={desktop.alt}
              width={desktop.width}
              height={desktop.height}
              sizes="(min-width: 1024px) 560px, 1px"
              className="w-full h-auto"
            />
          </div>
          {/* Phone */}
          <div className="absolute bottom-0 left-0 w-[30%] overflow-hidden border-[5px] shadow-2xl rounded-[1.6rem] border-light-obsidian bg-light-obsidian shadow-light-violet/30 dark:border-dark-slate dark:shadow-black/50">
            <Image
              src={mobile.src}
              alt={mobile.alt}
              width={mobile.width}
              height={mobile.height}
              sizes="(min-width: 1024px) 170px, 1px"
              className="object-cover object-top w-full aspect-[9/17]"
            />
          </div>
        </div>
      )}
    </section>
  );
};
