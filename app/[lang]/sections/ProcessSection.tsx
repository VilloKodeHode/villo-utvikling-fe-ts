import { ThemedH2, ThemedH4, ThemedP } from "@components/atoms/ThemedText";
import type { ComponentProps } from "@app-types/PageProps";

export const ProcessSection = ({ content }: ComponentProps) => {
  return (
    <section className="grid w-full gap-8 max-w-6xl">
      <ThemedH2 className="font-bold text-center">{content?.title}</ThemedH2>
      <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {content?.steps.map((step, index: number) => (
          <li
            key={step.title}
            className="grid content-start gap-3 p-6 rounded-lg glass-morphism-panel">
            {/* The list is already numbered for screen readers */}
            <span
              aria-hidden="true"
              className="grid w-10 h-10 font-bold rounded-full place-items-center bg-light-violet text-light-snow dark:bg-dark-lavender dark:text-dark-midnight">
              {index + 1}
            </span>
            <ThemedH4
              as="h3"
              className="font-bold">
              {step.title}
            </ThemedH4>
            <ThemedP>{step.text}</ThemedP>
          </li>
        ))}
      </ol>
    </section>
  );
};
