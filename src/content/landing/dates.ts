/** Publish and last substantive edit time for the landing pages and the glossary. Update UPDATED when you change their text. */
export const PAGE_PUBLISHED = '2026-12-10'
export const PAGE_UPDATED = '2026-12-10T07:30:00Z'

export const articleNode = (opts: { title: string; description: string; url: string; site: string }) => ({
  '@type': 'Article',
  headline: opts.title,
  description: opts.description,
  datePublished: PAGE_PUBLISHED,
  dateModified: PAGE_UPDATED,
  image: `${opts.site}/og-card-v3.png`,
  mainEntityOfPage: opts.url,
  author: { '@type': 'Organization', name: 'Forex News', url: opts.site },
  publisher: { '@type': 'Organization', name: 'Forex News', url: opts.site, logo: { '@type': 'ImageObject', url: `${opts.site}/icon-512.png` } },
})
