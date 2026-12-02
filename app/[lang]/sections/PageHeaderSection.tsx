import { ThemedH1, ThemedPLarge } from "@components/atoms/ThemedText";

// The top of pages that don't have a full hero: a short kicker,
// the page's H1 and an intro. children go below, e.g. a CTA.
export const PageHeaderSection = ({
  kicker,
  title,
  intro,
  children,
}: {
  kicker?: string;
  title: string;
  intro?: string;
  children?: React.ReactNode;
}) => {
  return (
    <section className="grid w-full gap-4 pt-10 max-w-6xl sm:pt-16">
      {kicker && (
        <p className="font-bold text-light-violet dark:text-dark-lavender">
          {kicker}
        </p>
      )}
      <ThemedH1 className="text-balance">{title}</ThemedH1>
      {intro && <ThemedPLarge className="max-w-3xl">{intro}</ThemedPLarge>}
      {children}
    </section>
  );
};
