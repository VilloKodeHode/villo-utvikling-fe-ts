import { ThemedH2, ThemedH4, ThemedP } from "@components/atoms/ThemedText";
import type { ComponentProps } from "@app-types/PageProps";

// The steps on a tinted band across the full width, connected by a line
// on large screens.
export const ProcessSection = ({ content }: ComponentProps) => {
  return (
    <div className="section-band">
      <section className="grid w-full gap-10 max-w-6xl">
        <ThemedH2 className="font-bold text-center">{content?.title}</ThemedH2>
        <div className="relative">
        {/* The line behind the numbers */}
        <div
          aria-hidden="true"
          className="absolute hidden h-0.5 lg:block top-6 left-[12.5%] right-[12.5%] bg-light-fog dark:bg-dark-shadow"
        />
        <ol className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {content?.steps.map((step, index: number) => (
            <li
              key={step.title}
              className="relative grid content-start gap-3 lg:text-center lg:justify-items-center">
              {/* The list is already numbered for screen readers */}
              <span
                aria-hidden="true"
                className="grid w-12 h-12 text-lg font-bold rounded-full place-items-center bg-light-violet text-light-paper ring-8 ring-light-mist dark:bg-dark-lavender dark:text-dark-midnight dark:ring-dark-midnight">
                {index + 1}
              </span>
              <ThemedH4
                as="h3"
                className="mt-2 font-bold">
                {step.title}
              </ThemedH4>
              <ThemedP className="max-w-xs">{step.text}</ThemedP>
            </li>
          ))}
        </ol>
        </div>
      </section>
    </div>
  );
};
