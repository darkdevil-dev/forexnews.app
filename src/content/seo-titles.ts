const SUFFIX = ' | Forex News'

/** Keeps the browser title at 60 characters or fewer: use the short title when the suffix would not fit. */
export function pageTitle(title: string, seoTitle?: string): string {
  if (seoTitle) return seoTitle
  return title.length + SUFFIX.length <= 60 ? `${title}${SUFFIX}` : title
}

export const BLOG_INDEX_TITLE = 'Forex Guides: Calendar, NFP, CPI and Risk | Forex News'

export const LEGAL_SEO_TITLES: Record<string, string> = {
  privacy: 'Privacy Policy for the Forex News Android App',
  terms: 'Terms of Service for the Forex News Android App',
  'risk-disclaimer': 'Risk Disclaimer for Forex Trading | Forex News',
  'refund-policy': 'Refund Policy for Forex News In-App Purchases',
  'delete-account': 'Delete Your Forex News Account and Data',
}
