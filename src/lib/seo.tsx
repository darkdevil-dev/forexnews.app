import { useEffect } from 'react'
import { SITE } from '@/lib/site'

export interface SeoProps {
  title: string
  description: string
  /** Path such as "/blog/" (leading slash, trailing slash for folders). */
  path: string
  type?: 'website' | 'article'
  image?: string
  noindex?: boolean
  keywords?: string[]
  published?: string
  modified?: string
  jsonLd?: Record<string, unknown>[]
}

const DEFAULT_IMAGE = `${SITE.url}/og-card-v3.png`

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function setLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

/** Sets the title, description, canonical, Open Graph, Twitter and JSON-LD tags for the current page. */
export function Seo({ title, description, path, type = 'website', image = DEFAULT_IMAGE, noindex, keywords, published, modified, jsonLd }: SeoProps) {
  const url = `${SITE.url}${path}`
  const ldKey = JSON.stringify(jsonLd ?? [])
  const kw = keywords?.join(', ') ?? ''

  useEffect(() => {
    document.title = title
    setMeta('name', 'description', description)
    if (kw) setMeta('name', 'keywords', kw)
    setMeta('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1')
    setLink('canonical', url)

    setMeta('property', 'og:type', type)
    setMeta('property', 'og:site_name', SITE.name)
    setMeta('property', 'og:url', url)
    setMeta('property', 'og:title', title)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:image', image)
    setMeta('property', 'og:image:alt', title)
    if (published) setMeta('property', 'article:published_time', published)
    if (modified) setMeta('property', 'article:modified_time', modified)

    setMeta('name', 'twitter:card', 'summary_large_image')
    setMeta('name', 'twitter:title', title)
    setMeta('name', 'twitter:description', description)
    setMeta('name', 'twitter:image', image === DEFAULT_IMAGE ? `${SITE.url}/twitter-card-v3.png` : image)

    document.head.querySelectorAll('script[data-seo-ld]').forEach((n) => n.remove())
    const items = JSON.parse(ldKey) as Record<string, unknown>[]
    items.forEach((item) => {
      const s = document.createElement('script')
      s.type = 'application/ld+json'
      s.setAttribute('data-seo-ld', 'true')
      s.textContent = JSON.stringify({ '@context': 'https://schema.org', ...item })
      document.head.appendChild(s)
    })
  }, [title, description, url, type, image, noindex, kw, published, modified, ldKey])

  return null
}

export function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: `${SITE.url}${it.path}`,
    })),
  }
}
