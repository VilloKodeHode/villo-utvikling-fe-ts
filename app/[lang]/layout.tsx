import type { Metadata } from "next";
import { Figtree, Noto_Color_Emoji } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import "../globals.css";
import CookiePopup from "@components/ui/cookies/CookiePopup";
import { AppUserProvider } from "@contexts/UserContext";
import { NavBar } from "@components/ui/navigation/navbar/NavBar";
import { Header } from "@components/ui/header/Header";
import Footer from "@components/ui/footer/Footer";
import { FloatingUtilsBar } from "@components/ui/header/floatingUtilBar/FloatingUtilBar";
import { ScrollToTopButton } from "@components/atoms/ScrollToTopButton";
import { StickyCta } from "@components/ui/stickycta/StickyCta";
import type { PageProps, RootProps } from "@app-types/PageProps";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { DeferredCosmos } from "@components/animation/Dynamic3DExports";
import { getDictionary } from "@lib/get-dictionary";
import { businessJsonLd, jsonLdHtml } from "@lib/seo";
import { siteUrls } from "@i18n/routing";

export const figtree = Figtree({ subsets: ["latin"], display: "swap" });
export const noto_emoji = Noto_Color_Emoji({
  weight: "400",
  subsets: ["emoji"],
  display: "swap",
});

// Defaults for every page. Each page sets its own title, description,
// canonical and hreflang through pageMetadata() in lib/seo.ts.
export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const dictionary = await getDictionary(lang);

  return {
    metadataBase: new URL(siteUrls[lang]),
    title: {
      default: "Villo Utvikling",
      template: "%s | Villo Utvikling",
    },
    description: dictionary.metadata.home.description,
    authors: [{ name: "Joakim Villo" }],
    icons: {
      icon: "/images/logo/logo-lightmode.svg",
    },
  };
}

export function generateStaticParams() {
  return [{ lang: "en" }, { lang: "no" }];
}

export default async function RootLayout({ children, params }: RootProps) {
  const { lang } = await params;
  setRequestLocale(lang as any);
  const messages = await getMessages();

  // Cast messages to any for legacy component compatibility
  const dictionary = messages as any;
  const jsonLd = businessJsonLd(lang as any, dictionary.business);

  return (
    <html
      lang={lang === "en" ? "en" : "nb"}
      suppressHydrationWarning>
      <body
        className={`${figtree.className} relative min-h-screen transition-colors duration-1000 bg-light-snow dark:bg-dark-midnight overflow-x-hidden antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdHtml(jsonLd) }}
        />
        {/* Only the small "ui" namespace is used by client components */}
        <NextIntlClientProvider messages={{ ui: dictionary.ui }}>
          <AppUserProvider>
            <a
              href="#main"
              className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-200 focus:px-4 focus:py-2 focus:rounded-md bg-light-violet text-light-snow dark:bg-dark-lavender dark:text-dark-midnight font-bold">
              {dictionary.ui.skipToContent}
            </a>
            <div
              aria-hidden="true"
              className="fixed inset-0 -z-10 pointer-events-none md:hidden star-background [--star:var(--color-light-dusk)] dark:[--star:var(--color-dark-frost)]"
            />
            <DeferredCosmos />
            <Header />
            <FloatingUtilsBar />
            <NavBar content={dictionary.menu_items} />

            <main
              id="main"
              tabIndex={-1}
              className="flex flex-col items-center px-4 sm:px-6 lg:px-12 justify-start overflow-x-hidden sm:mb-24 mb-12 sm:gap-28 gap-14 focus:outline-none">
              {children}
            </main>
            <Footer
              content={dictionary.footer}
              business={dictionary.business}
              landingPages={dictionary.landingPages}
              lang={lang as any}
            />
            <StickyCta />
            <CookiePopup content={dictionary.cookie} />
            <ScrollToTopButton />
          </AppUserProvider>
          <SpeedInsights />
          <Analytics />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
