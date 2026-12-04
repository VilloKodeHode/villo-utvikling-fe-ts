import {
  ThemedH2,
  ThemedH4,
  ThemedP,
  ThemedPLarge,
} from "@components/atoms/ThemedText";
import { CheckIcon } from "@components/atoms/SvgIcons";
import type { ComponentProps } from "@app-types/PageProps";

// data-scroll-target: the 3D down arrow scrolls to this section
export const ProblemSection = ({ content }: ComponentProps) => {
  return (
    <section
      data-scroll-target
      className="grid w-full gap-8 max-w-6xl">
      <div className="grid gap-2 text-center">
        <ThemedH2 className="font-bold text-balance">{content?.title}</ThemedH2>
        <ThemedPLarge>{content?.intro}</ThemedPLarge>
      </div>
      <ul className="grid gap-6 md:grid-cols-3">
        {content?.items.map((item) => (
          <li
            key={item.title}
            className="grid content-start gap-3 p-6 rounded-2xl glass-morphism-panel">
            <ThemedH4
              as="h3"
              className="font-bold">
              {item.title}
            </ThemedH4>
            <ThemedP>{item.problem}</ThemedP>
            <p className="flex gap-2 text-light-obsidian dark:text-dark-ice">
              <CheckIcon />
              <span>
                <strong className="text-light-violet dark:text-dark-lavender">
                  {content.solutionLabel}
                </strong>{" "}
                {item.solution}
              </span>
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
};
