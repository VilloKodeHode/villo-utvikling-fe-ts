import { Link } from "@i18n/routing";
import type { ComponentProps } from "@app-types/PageProps";

// The last call to action on a page: a solid violet panel, so it stands
// out from the light cards above it.
export const FinalCtaSection = ({ content }: ComponentProps) => {
  return (
    <section className="w-full max-w-5xl">
      <div className="relative grid gap-6 px-6 py-12 overflow-hidden text-center rounded-3xl sm:px-12 sm:py-16 justify-items-center bg-linear-135 from-light-violet to-dark-deep-violet shadow-xl shadow-light-violet/25 dark:from-dark-deep-violet dark:to-dark-slate dark:shadow-none">
        {/* Soft light circles for depth */}
        <div
          aria-hidden="true"
          className="absolute rounded-full -top-24 -right-16 w-72 h-72 bg-light-paper/10 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="absolute rounded-full -bottom-28 -left-20 w-80 h-80 bg-light-lavender/20 blur-3xl"
        />
        <h2 className="relative font-bold text-balance text-light-paper text-h4 leading-h4 sm:text-h2 sm:leading-h2">
          {content?.title}
        </h2>
        <p className="relative max-w-2xl text-light-paper text-p leading-p md:text-h5 md:leading-h5">
          {content?.text}
        </p>
        <Link
          href="/contact"
          data-track="CTA click"
          data-track-location="final_cta"
          className="relative rounded-full">
          <span className="button-style bg-light-paper text-light-violet shadow-lg shadow-black/10 hover:bg-light-mist dark:text-dark-deep-violet">
            {content?.cta}
          </span>
        </Link>
      </div>
    </section>
  );
};
