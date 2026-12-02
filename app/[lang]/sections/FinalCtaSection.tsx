import { Link } from "@i18n/routing";
import { ThemedH2, ThemedPLarge } from "@components/atoms/ThemedText";
import { CTAButton } from "@components/atoms/Buttons";
import type { ComponentProps } from "@app-types/PageProps";

export const FinalCtaSection = ({ content }: ComponentProps) => {
  return (
    <section className="w-full max-w-4xl">
      <div className="grid gap-6 p-8 text-center rounded-lg sm:p-12 justify-items-center glass-morphism-panel">
        <ThemedH2 className="font-bold text-balance">{content?.title}</ThemedH2>
        <ThemedPLarge className="max-w-2xl">{content?.text}</ThemedPLarge>
        <Link
          href="/contact"
          data-track="CTA click"
          data-track-location="final_cta"
          className="rounded-full">
          <CTAButton>{content?.cta}</CTAButton>
        </Link>
      </div>
    </section>
  );
};
