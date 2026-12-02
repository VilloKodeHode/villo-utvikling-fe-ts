import bundleAnalyzer from "@next/bundle-analyzer";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin();

const productionHost = [
  { type: "host", value: "(?:www\\.)?villoutvikling\\.(?:no|com)" },
];
const norwegianHost = [{ type: "host", value: "(?:www\\.)?villoutvikling\\.no" }];
const englishHost = [{ type: "host", value: "(?:www\\.)?villoutvikling\\.com" }];

// The .no site used English URLs before. Mirrors the pathnames and
// serviceSlugs in i18n/routing.ts.
const oldNorwegianUrls = {
  "/about": "/om",
  "/contact": "/kontakt",
  "/portfolio": "/portefolje",
  "/services": "/tjenester",
  "/services/website": "/tjenester/nettside",
  "/services/SEO": "/tjenester/seo",
  "/services/webcontent": "/tjenester/nettinnhold",
  "/services/CMS": "/tjenester/cms",
  "/services/sosialmedia_integration": "/tjenester/sosiale-medier",
};

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Locale-prefixed URLs (/no/..., /en/...) are not used in production.
  // Send them straight to the right domain with a permanent redirect,
  // instead of next-intl's temporary redirect chain.
  async redirects() {
    return [
      {
        source: "/no/:path*",
        has: productionHost,
        destination: "https://www.villoutvikling.no/:path*",
        permanent: true,
      },
      {
        source: "/en/:path*",
        has: productionHost,
        destination: "https://www.villoutvikling.com/:path*",
        permanent: true,
      },
      ...Object.entries(oldNorwegianUrls).map(([source, destination]) => ({
        source,
        has: norwegianHost,
        destination,
        permanent: true,
      })),
      // The English social media page had an untidy URL before
      {
        source: "/services/sosialmedia_integration",
        has: englishHost,
        destination: "/services/social-media",
        permanent: true,
      },
    ];
  },
};

// Enable analyzer conditionally
const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
});

// Wrap the config
const configWithAnalyzer = withBundleAnalyzer(withNextIntl(nextConfig));

export default configWithAnalyzer;
