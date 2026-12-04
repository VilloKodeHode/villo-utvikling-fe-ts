import type { DictionaryContent } from "@app-types/PageProps";
import { Link, landingSlugs, type Locale } from "@i18n/routing";
import LogoComponent from "@components/atoms/Logo";
import {
  FacebookLogoLink,
  GithubLogoLink,
  LinkedInLogoLink,
} from "@components/atoms/LogoLink";

export default function Footer({
  content,
  business,
  landingPages,
  lang,
}: {
  content: DictionaryContent;
  business: DictionaryContent;
  landingPages: DictionaryContent;
  lang: Locale;
}) {
  const year = new Date().getFullYear();
  const linkStyle =
    "text-light-charcoal dark:text-dark-glacier underline-offset-4 hover:underline hover:text-light-violet dark:hover:text-dark-lavender";
  const headingStyle =
    "mb-3 text-sm font-bold tracking-wide uppercase text-light-obsidian dark:text-dark-ice";

  return (
    <footer className="relative z-1 border-t bg-light-mist/70 border-light-cloud dark:bg-dark-onyx/50 dark:border-dark-slate">
      <div className="grid gap-10 px-4 py-14 mx-auto max-w-6xl sm:px-6 sm:py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr]">
        <div className="grid content-start gap-5">
          <LogoComponent />
          <p className="max-w-xs text-light-charcoal dark:text-dark-glacier">
            {content.tagline}
          </p>
          <div className="flex gap-4">
            <LinkedInLogoLink />
            <GithubLogoLink />
            <FacebookLogoLink />
          </div>
        </div>

        <div>
          <h2 className={headingStyle}>{content.contactTitle}</h2>
          <address className="grid gap-2 not-italic">
            <a
              className={linkStyle}
              href={`mailto:${business.email}`}
              aria-label={`${content.emailLabel}: ${business.email}`}>
              {business.email}
            </a>
            <a
              className={linkStyle}
              href={`tel:${business.phone}`}
              aria-label={`${content.phoneLabel}: ${business.phoneDisplay}`}>
              {business.phoneDisplay}
            </a>
            <p className="text-light-charcoal dark:text-dark-glacier">
              {business.streetAddress}
              <br />
              {business.postalCode} {business.locality}
            </p>
          </address>
        </div>

        {/* Links to the local landing pages for industries and places */}
        <nav
          aria-label={landingPages.footerNavLabel}
          className="grid grid-cols-2 gap-8">
          {landingPages.groups.map((group) => (
            <div key={group.title}>
              <h2 className={headingStyle}>{group.title}</h2>
              <ul className="grid gap-2">
                {group.items.map((key: string) => (
                  <li key={key}>
                    <Link
                      href={{
                        pathname: "/[landing]",
                        params: { landing: landingSlugs[key][lang] },
                      }}
                      className={linkStyle}>
                      {landingPages.items[key].linkLabel}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="border-t border-light-cloud dark:border-dark-slate">
        <div className="flex flex-wrap items-center justify-between gap-4 px-4 py-6 mx-auto text-sm max-w-6xl sm:px-6 text-light-charcoal dark:text-dark-glacier">
          <p>{`© ${year} ${business.name}`}</p>
          <Link
            href="/privacy"
            className={linkStyle}>
            {content.privacyLink}
          </Link>
        </div>
      </div>
    </footer>
  );
}
