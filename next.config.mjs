import bundleAnalyzer from "@next/bundle-analyzer";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin();

const productionHost = [
  { type: "host", value: "(?:www\\.)?villoutvikling\\.(?:no|com)" },
];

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
