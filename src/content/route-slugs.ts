/**
 * Route slugs kept in a tiny module so the app shell does not bundle the page content.
 * `bun run build` (scripts/seo-pages.ts) fails if these lists drift from the real content.
 */
export const LANDING_SLUGS = [
  'download-forex-news-app',
  'forex-faq',
  'economic-calendar',
  'position-size-calculator',
  'risk-reward-calculator',
  'pip-value-calculator',
  'forex-market-hours',
  'about',
] as const

export const LEGAL_SLUGS = ['privacy', 'terms', 'risk-disclaimer', 'refund-policy', 'delete-account'] as const
