import type { NextConfig } from "next";
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin();

const nextConfig: NextConfig = {
  // The Marketplace List legal pages are rendered on demand and pick the Markdown file
  // by language at runtime, so the files must be shipped with the serverless function.
  outputFileTracingIncludes: {
    '/[locale]/marketplace-list/politica-de-privacidade': ['./content/marketplace-list-privacy-policy*.md'],
    '/[locale]/marketplace-list/termos-de-uso': ['./content/marketplace-list-terms-of-use*.md']
  }
};

export default withNextIntl(nextConfig);
