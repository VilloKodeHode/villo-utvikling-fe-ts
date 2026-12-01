import { ThemedP } from "@components/atoms/ThemedText";
import type { DictionaryContent } from "@app-types/PageProps";
import {
  ContactLogoLink,
  FacebookLogoLink,
  GithubLogoLink,
  LinkedInLogoLink,
} from "@components/atoms/LogoLink";

export default function Footer({
  content,
  business,
}: {
  content: DictionaryContent;
  business: DictionaryContent;
}) {
  const year = new Date().getFullYear();
  const linkStyle =
    "underline-offset-4 hover:underline hover:text-light-violet dark:hover:text-dark-lavender";

  return (
    <footer
      className={`z-1 relative py-24 sm:px-6 lg:px-12 px-4
       glass-morphism-ui`}>
      <div className="absolute w-0 left-0 top-0 h-0.5 duration-1000 transition-[width] dark:w-full bg-dark-slate" />
      <div className="absolute w-full right-0 top-0 h-0.5 duration-1000 transition-[width] dark:w-0 bg-light-cloud" />
      <div className="flex flex-col items-center justify-center w-full gap-4 sm:justify-between sm:flex-row">
        <div
          className={`flex flex-col gap-2
            text-light-snow dark:text-dark-ice
          `}>
          <div className="flex gap-4">
            <ContactLogoLink />
            <LinkedInLogoLink />
            <GithubLogoLink />
            <FacebookLogoLink />
          </div>
          <address className="not-italic flex flex-col gap-2">
            <ThemedP>
              {content.emailLabel}:{" "}
              <a
                className={linkStyle}
                href={`mailto:${business.email}`}>
                {business.email}
              </a>
            </ThemedP>
            <ThemedP>
              {content.phoneLabel}:{" "}
              <a
                className={linkStyle}
                href={`tel:${business.phone}`}>
                {business.phoneDisplay}
              </a>
            </ThemedP>
            <ThemedP>
              {content.addressLabel}: {business.streetAddress},{" "}
              {business.postalCode} {business.locality}
            </ThemedP>
          </address>
        </div>
        <div
          className={`flex items-center text-center
            text-light-ash dark:text-white
          `}>
          <p className="text-h4">{`© ${year} ${business.name}`}</p>
        </div>
      </div>
    </footer>
  );
}
