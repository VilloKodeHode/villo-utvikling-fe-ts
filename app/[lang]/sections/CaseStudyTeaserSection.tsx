import Image from "next/image";
import { Link } from "@i18n/routing";
import { ThemedH3, ThemedP } from "@components/atoms/ThemedText";
import { ArrowCTA } from "@components/atoms/Buttons";
import { CheckIcon } from "@components/atoms/SvgIcons";
import type { ComponentProps } from "@app-types/PageProps";

export const CaseStudyTeaserSection = ({ content }: ComponentProps) => {
  return (
    <section className="w-full max-w-6xl">
      <div className="grid items-center gap-8 p-6 rounded-lg sm:p-10 glass-morphism-panel md:grid-cols-[1fr_2fr]">
        <div className="grid p-6 rounded-lg md:p-8 place-items-center bg-light-snow/70 dark:bg-dark-midnight/50">
          <Image
            src={content?.image}
            alt={content?.imageAlt}
            width={94}
            height={80}
            className="w-full h-auto max-w-24 md:max-w-48 dark:invert"
          />
        </div>
        <div className="grid gap-4">
          <p className="font-bold text-light-violet dark:text-dark-lavender">
            {content?.label}
          </p>
          <ThemedH3
            as="h2"
            className="font-bold text-balance">
            {content?.title}
          </ThemedH3>
          <ThemedP>{content?.text}</ThemedP>
          <ul className="grid gap-2">
            {content?.points.map((point: string) => (
              <li
                key={point}
                className="flex gap-2 text-light-obsidian dark:text-dark-ice">
                <CheckIcon />
                {point}
              </li>
            ))}
          </ul>
          <Link
            href={{ pathname: "/portfolio/[slug]", params: { slug: content?.slug } }}
            className="mt-2 rounded-full w-fit">
            <ArrowCTA>{content?.cta}</ArrowCTA>
          </Link>
        </div>
      </div>
    </section>
  );
};
