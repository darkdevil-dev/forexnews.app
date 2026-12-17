/**
 * Post-build SEO step. Writes one static HTML file per route (title, description, canonical,
 * Open Graph, Twitter, JSON-LD and crawlable body text) plus sitemap.xml and robots.txt.
 *
 * Usage: bun run scripts/seo-pages.ts   (runs automatically after `bun run build`)
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { badgesBlockHtml } from '../src/content/badge-list'
import { FAQS } from '../src/content/faqs'
import { GLOSSARY, termSlug } from '../src/content/glossary'
import { LANDING_PAGES } from '../src/content/landing'
import { LANDING_SLUGS, LEGAL_SLUGS } from '../src/content/route-slugs'
import { articleNode, PAGE_UPDATED } from '../src/content/landing/dates'
import { BLOG_INDEX_TITLE, LEGAL_SEO_TITLES, pageTitle } from '../src/content/seo-titles'
import { join } from 'node:path'
import { POSTS } from '../src/content/blog'
import { LEGAL_DOCS } from '../src/content/legal'
import { SITE } from '../src/lib/site'

const sameSet = (a: readonly string[], b: readonly string[]) => a.length === b.length && a.every((x) => b.includes(x))
if (!sameSet(LANDING_SLUGS, LANDING_PAGES.map((p) => p.slug)) || !sameSet(LEGAL_SLUGS, LEGAL_DOCS.map((d) => d.slug))) {
  throw new Error('src/content/route-slugs.ts is out of date: update LANDING_SLUGS and LEGAL_SLUGS to match src/content/landing and src/content/legal')
}

interface Page {
  path: string
  title: string
  description: string
  type?: 'website' | 'article'
  html: string
  lastmod?: string
  /** Original publish date for articles. */
  published?: string
  priority: string
  /** JSON-LD objects written into the static head. */
  ld?: Record<string, unknown>[]
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

function inline(raw: string): string {
  const text = raw.split('{{EMAIL}}').join(SITE.email)
  return esc(text)
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_m, label: string, href: string) => `<a href="${href}">${label}</a>`)
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
}

function markdownToHtml(md: string): string {
  return md
    .trim()
    .split(/\n{2,}/)
    .map((block) => {
      const lines = block.split('\n')
      if (block.startsWith('## ')) return `<h2>${inline(block.slice(3))}</h2>`
      if (block.startsWith('### ')) return `<h3>${inline(block.slice(4))}</h3>`
      if (lines.every((l) => l.startsWith('- '))) return `<ul>${lines.map((l) => `<li>${inline(l.slice(2))}</li>`).join('')}</ul>`
      if (lines.every((l) => /^\d+\.\s/.test(l))) return `<ol>${lines.map((l) => `<li>${inline(l.replace(/^\d+\.\s/, ''))}</li>`).join('')}</ol>`
      if (lines.length > 2 && lines.every((l) => l.startsWith('|'))) {
        const cells = (l: string) => l.replace(/^\||\|$/g, '').split('|').map((c) => inline(c.trim()))
        const [head, , ...rows] = lines
        return `<table><thead><tr>${cells(head).map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${cells(r).map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`
      }
      if (block.startsWith('> ')) return `<blockquote>${inline(lines.map((l) => l.replace(/^>\s?/, '')).join(' '))}</blockquote>`
      return `<p>${inline(lines.join(' '))}</p>`
    })
    .join('\n')
}

const nav = `<footer><nav aria-label="Site pages"><ul><li><a href="/">Home</a></li><li><a href="/blog/">Blog</a></li><li><a href="/contact/">Contact</a></li><li><a href="/forex-glossary/">Forex glossary</a></li>${LANDING_PAGES.map((p) => `<li><a href="/${p.slug}/">${esc(p.title)}</a></li>`).join('')}${POSTS.map((p) => `<li><a href="/blog/${p.slug}/">${esc(p.title)}</a></li>`).join('')}${LEGAL_DOCS.map((d) => `<li><a href="/${d.slug}/">${esc(d.title)}</a></li>`).join('')}<li><a href="${SITE.play}">Forex News on Google Play</a></li><li><a href="${SITE.x}">Forex News builder on X</a></li></ul></nav></footer>`

const crumbs = (items: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: `${SITE.url}${it.path}` })),
})

const FEATURES: [string, string][] = [
  ['Live economic calendar', 'Follow today, tomorrow and this week with actual, forecast and previous values, high, medium and low impact levels, and filters for the US, Euro Area, UK, Japan, China, Canada, Australia, Switzerland and 40+ more countries.'],
  ['Release alerts', 'Automatic alarms for high and medium impact events in the countries you choose, a notification before the release and another when the actual number is out, plus an alarm for any single event such as NFP or the FOMC decision.'],
  ['Price alerts', 'Set Crosses Above or Crosses Below triggers for pairs, gold (XAU/USD), silver, WTI crude oil and Bitcoin and get a push notification when the level trades.'],
  ['AI summaries and trade verdicts', 'Open a major release to read a plain language summary of the numbers, the market impact and how markets reacted to similar events, with a Bullish, Bearish or Neutral bias and a confidence score.'],
  ['Market sessions map', 'A 24 hour UTC map of the Sydney, Tokyo, London and New York sessions with opens, closes and overlap periods.'],
  ['Trading calculators and trade journal', 'Position size and stop loss and risk to reward calculators, plus a journal that logs entries, exits, size, leverage, stop loss and take profit and tracks win rate, profit factor, best trade and net profit or loss.'],
]

const homeHtml = `<h1>Forex News App: Economic Calendar and Alerts for Android</h1><p>${esc(SITE.tagline)}</p><p>Forex News is an Android app for traders who plan around NFP, CPI, FOMC and central bank decisions. It combines a live forex economic calendar, release and price alerts, AI summaries, a market session map, trading calculators and a trade journal in one app.</p><p><a href="${SITE.play}">Get Forex News on Google Play</a></p><h2>What Forex News does</h2><ul>${FEATURES.map(([t, d]) => `<li><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join('')}</ul><h2>Ratings and downloads</h2><p>Forex News is rated 4.6 from 301 reviews on Google Play, has more than 5,000 downloads and is available in English, Spanish, French, German, Japanese and Arabic with light, dark and AMOLED themes.</p><h2>Frequently asked questions</h2>${FAQS.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('')}<h2>Forex guides</h2><ul>${POSTS.slice(0, 5).map((p) => `<li><a href="/blog/${p.slug}/">${esc(p.title)}</a>: ${esc(p.description)}</li>`).join('')}</ul>`

const contactHtml = `<h1>Contact Forex News</h1><p>Email <a href="mailto:${SITE.email}">${SITE.email}</a> or use the contact form to reach the Forex News team. We read every message about the Android app, the economic calendar, alerts and calculators.</p><h2>What we can help with</h2><ul><li>General questions about how the app works</li><li>Bug reports and notification or alert issues</li><li>Questions about economic calendar data</li><li>Calculator feature requests and feedback</li><li>Privacy questions and data deletion requests, see the <a href="/delete-account/">delete account page</a></li><li>Partnerships and directory listings</li></ul><h2>Before you write</h2><p>Include your Android version, the app version and what you expected to happen so we can reply faster. Read the <a href="/privacy/">privacy policy</a> and the <a href="/risk-disclaimer/">risk disclaimer</a> for how data and trading content are handled. Forex News does not give financial advice.</p>`


const pages: Page[] = [
  {
    path: '/',
    title: 'Forex News App for Android: Economic Calendar and Alerts',
    description:
      'Forex News app for Android: live economic calendar with NFP, CPI and FOMC alerts, price alerts, AI summaries, a trade journal and risk calculators.',
    priority: '1.0',
    html: `${homeHtml}${nav}`,
  },
  {
    path: '/blog/',
    title: BLOG_INDEX_TITLE,
    description: 'Practical forex guides on reading the economic calendar, setting NFP and CPI alerts, understanding nonfarm payrolls and CPI, and calculating position size.',
    priority: '0.8',
    ld: [crumbs([{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blog/' }])],
    html: `<h1>Get more out of every forex release.</h1><p>Also published on <a href="${SITE.elsewhere.linkedin}">LinkedIn</a>, <a href="${SITE.elsewhere.medium}">Medium</a> and <a href="${SITE.elsewhere.xPost}">X</a>.</p><ul>${POSTS.map((p) => `<li><a href="/blog/${p.slug}/">${esc(p.title)}</a><p>${esc(p.description)}</p></li>`).join('')}</ul>${nav}`,
  },
  {
    path: '/contact/',
    title: 'Contact Forex News | Support, Feedback and Partnerships',
    description: 'Contact the Forex News team for help with the Android app, economic calendar data, alerts, privacy requests, feedback or directory partnerships.',
    priority: '0.5',
    html: `${contactHtml}${nav}`,
    ld: [crumbs([{ name: 'Home', path: '/' }, { name: 'Contact', path: '/contact/' }])],
  },
  ...LANDING_PAGES.map<Page>((p) => ({
    path: `/${p.slug}/`,
    title: p.seoTitle,
    description: p.description,
    priority: '0.8',
    ld: [
      p.slug === 'download-forex-news-app'
        ? { '@type': 'MobileApplication', name: 'Forex News: Economic Calendar', description: p.description, url: `${SITE.url}/${p.slug}/`, applicationCategory: 'FinanceApplication', operatingSystem: 'Android 8.0+', downloadUrl: 'https://play.google.com/store/apps/details?id=com.forexnews.app', installUrl: 'https://play.google.com/store/apps/details?id=com.forexnews.app', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, isPartOf: { '@id': `${SITE.url}/#website` } }
        : p.slug === 'about'
        ? { '@type': 'AboutPage', name: p.title, description: p.description, url: `${SITE.url}/${p.slug}/`, isPartOf: { '@id': `${SITE.url}/#website` } }
        : p.tool
          ? { '@type': 'WebApplication', name: p.title, description: p.description, url: `${SITE.url}/${p.slug}/`, applicationCategory: 'FinanceApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, isPartOf: { '@id': `${SITE.url}/#website` } }
          : { '@type': 'WebPage', name: p.title, description: p.description, url: `${SITE.url}/${p.slug}/`, isPartOf: { '@id': `${SITE.url}/#website` } },
      articleNode({ title: p.title, description: p.description, url: `${SITE.url}/${p.slug}/`, site: SITE.url }),
      { '@type': 'FAQPage', mainEntity: p.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
      crumbs([{ name: 'Home', path: '/' }, { name: p.title, path: `/${p.slug}/` }]),
    ],
    html: `<section><h1>${esc(p.title)}</h1><p>${esc(p.intro)}</p><p>Last updated <time datetime="${PAGE_UPDATED}">2026-12-10</time></p>${markdownToHtml(p.body)}<h2>Frequently asked questions</h2>${p.faqs.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('')}</section>${nav}`,
  })),
  {
    path: '/forex-glossary/',
    title: 'Forex Glossary: Trading Terms and Definitions',
    description: `Plain English definitions of ${GLOSSARY.length} forex trading terms, from pip, spread and leverage to NFP, CPI, FOMC, hawkish and dovish.`,
    priority: '0.8',
    ld: [
      {
        '@type': 'DefinedTermSet',
        name: 'Forex News glossary',
        url: `${SITE.url}/forex-glossary/`,
        hasDefinedTerm: [...GLOSSARY]
          .sort((a, b) => a.term.localeCompare(b.term))
          .map((t) => ({ '@type': 'DefinedTerm', name: t.term, description: t.def, url: `${SITE.url}/forex-glossary/#${termSlug(t.term)}`, inDefinedTermSet: `${SITE.url}/forex-glossary/` })),
      },
      articleNode({ title: 'Forex glossary', description: `Plain English definitions of ${GLOSSARY.length} forex trading terms.`, url: `${SITE.url}/forex-glossary/`, site: SITE.url }),
      crumbs([{ name: 'Home', path: '/' }, { name: 'Forex glossary', path: '/forex-glossary/' }]),
    ],
    html: `<section><h1>Forex Glossary: ${GLOSSARY.length} Trading Terms Explained</h1><p>Clear, short definitions of the terms you meet on the economic calendar and in your trading platform.</p><p>Last updated <time datetime="${PAGE_UPDATED}">2026-12-10</time></p><dl>${[...GLOSSARY]
      .sort((a, b) => a.term.localeCompare(b.term))
      .map((t) => `<dt id="${termSlug(t.term)}">${esc(t.term)}</dt><dd>${esc(t.def)}</dd>`)
      .join('')}</dl></section>${nav}`,
  },
  ...POSTS.map<Page>((p) => ({
    path: `/blog/${p.slug}/`,
    title: pageTitle(p.title, p.seoTitle),
    description: p.description,
    type: 'article',
    lastmod: p.updated ?? p.date,
    published: p.date,
    ld: [
      {
        '@type': 'Article',
        headline: p.title,
        description: p.description,
        datePublished: p.date,
        dateModified: p.updated ?? p.date,
        keywords: p.keywords.join(', '),
        abstract: p.takeaway,
        articleSection: p.tag,
        image: `${SITE.url}/og-card-v3.png`,
        mainEntityOfPage: `${SITE.url}/blog/${p.slug}/`,
        author: { '@type': 'Organization', name: SITE.name, url: SITE.url },
        publisher: { '@type': 'Organization', name: SITE.name, url: SITE.url, logo: { '@type': 'ImageObject', url: `${SITE.url}/icon-512.png` } },
      },
      { '@type': 'FAQPage', mainEntity: p.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
      crumbs([{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blog/' }, { name: p.title, path: `/blog/${p.slug}/` }]),
    ],
    priority: '0.7',
    html: `<article><header><h1>${esc(p.title)}</h1><aside aria-label="Key takeaway"><p><strong>Key takeaway:</strong> ${esc(p.takeaway)}</p></aside><p>${esc(p.description)}</p><p>By Forex News team. Published <time datetime="${p.date}">${p.date}</time>.${p.updated ? ` Updated <time datetime="${p.updated}">${p.updated.slice(0, 10)}</time>.` : ''}</p></header>${markdownToHtml(p.body)}<h2>Frequently asked questions</h2>${p.faqs.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('')}</article>${nav}`,
  })),
  ...LEGAL_DOCS.map<Page>((d) => ({
    path: `/${d.slug}/`,
    title: LEGAL_SEO_TITLES[d.slug] ?? `${d.title} | Forex News`,
    description: d.description,
    priority: '0.3',
    ld: [
      { '@type': 'WebPage', name: d.title, description: d.description, url: `${SITE.url}/${d.slug}/`, isPartOf: { '@id': `${SITE.url}/#website` } },
      crumbs([{ name: 'Home', path: '/' }, { name: d.title, path: `/${d.slug}/` }]),
    ],
    html: `<section><h1>${esc(d.title)}</h1><p>${esc(d.intro)}</p>${markdownToHtml(d.body)}</section>${nav}`,
  })),
]

// Stable lastmod values: a sitemap date that changes on every build tells Google nothing, so each page uses the date its content last changed.
const LATEST_POST = [...POSTS.map((p) => (p.updated ?? p.date).slice(0, 10))].sort().reverse()[0] ?? PAGE_UPDATED.slice(0, 10)
const legalDate = (updated: string): string => {
  const d = new Date(`${updated} UTC`)
  return Number.isNaN(d.getTime()) ? PAGE_UPDATED.slice(0, 10) : d.toISOString().slice(0, 10)
}
const lastmodFor = (p: Page): string => {
  if (p.lastmod) return p.lastmod.slice(0, 10)
  if (p.path === '/' || p.path === '/blog/') return LATEST_POST
  const legal = LEGAL_DOCS.find((d) => `/${d.slug}/` === p.path)
  if (legal) return legalDate(legal.updated)
  return PAGE_UPDATED.slice(0, 10)
}

function sitemap(): string {
  const urls = pages
    .map((p) => `  <url>\n    <loc>${SITE.url}${p.path}</loc>\n    <lastmod>${lastmodFor(p)}</lastmod>\n    <priority>${p.priority}</priority>\n  </url>`)
    .join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
}

const AGENTS = ['Googlebot', 'Bingbot', 'OAI-SearchBot', 'GPTBot', 'PerplexityBot', 'Claude-SearchBot', 'ClaudeBot', 'Applebot', 'Applebot-Extended']

const robots = [
  'User-agent: *',
  'Allow: /',
  'Content-Signal: search=yes, ai-input=yes, ai-train=no',
  '',
  ...AGENTS.flatMap((a) => [`User-agent: ${a}`, 'Allow: /', '']),
  `Sitemap: ${SITE.url}/sitemap.xml`,
  '',
].join('\n')

const withEmail = (s: string) => s.split('{{EMAIL}}').join(SITE.email)

function llmsTxt(): string {
  const line = (title: string, path: string, desc: string) => `- [${title}](${SITE.url}${path}): ${desc}`
  return [
    `# ${SITE.name}`,
    '',
    '> Live forex economic calendar, release alerts, AI trade verdicts, a trade journal, risk calculators and a market session map for Android.',
    '',
    `${SITE.name} (${SITE.url}/) is an Android app for currency traders who follow scheduled data releases such as NFP, CPI and central bank decisions. This site holds the app overview, educational trading guides, legal pages and contact details. Content is educational and is not financial advice.`,
    '',
    '## Core pages',
    '',
    line('Forex News home', '/', 'App overview, features, position size calculator, live market session map, reviews and FAQ.'),
    line('Blog', '/blog/', 'How-to guides and explainers on the economic calendar, alerts, NFP, CPI and position sizing.'),
    line('Contact', '/contact/', `Support, feedback and partnerships. Email ${SITE.email}.`),
    `- [Google Play listing](${SITE.play}): Download the Android app.`,
    '',
    '## Tools and reference',
    '',
    ...LANDING_PAGES.map((p) => line(p.title, `/${p.slug}/`, p.description)),
    line('Forex glossary', '/forex-glossary/', `Definitions of ${GLOSSARY.length} forex trading terms.`),
    '',
    '## Guides',
    '',
    ...POSTS.map((p) => line(p.title, `/blog/${p.slug}/`, p.description)),
    '',
    '## Legal',
    '',
    ...LEGAL_DOCS.map((d) => line(d.title, `/${d.slug}/`, d.description)),
    '',
    '## Optional',
    '',
    line('Full text of guides and legal pages', '/llms-full.txt', 'All guides and legal pages in one plain text file.'),
    line('Sitemap', '/sitemap.xml', 'XML sitemap of every public page.'),
    `- [Builder on X](${SITE.x}): Updates from the developer.`,
    '',
  ].join('\n')
}

function llmsFull(): string {
  const docs = [
    ...POSTS.map((p) => `# ${p.title}\n\nURL: ${SITE.url}/blog/${p.slug}/\nPublished: ${p.date}\nType: ${p.kind}, ${p.tag}\n\nKey takeaway: ${p.takeaway}\n\nShort answer: ${p.shortAnswer}\n\n${withEmail(p.body).trim()}\n\n## Frequently asked questions\n\n${p.faqs.map((f) => `**${f.q}**\n${f.a}`).join('\n\n')}`),
    ...LANDING_PAGES.map((p) => `# ${p.title}\n\nURL: ${SITE.url}/${p.slug}/\n\n${p.intro}\n\n${withEmail(p.body).trim()}\n\n## Frequently asked questions\n\n${p.faqs.map((f) => `**${f.q}**\n${f.a}`).join('\n\n')}`),
    `# Forex glossary\n\nURL: ${SITE.url}/forex-glossary/\n\n${[...GLOSSARY].sort((a, b) => a.term.localeCompare(b.term)).map((t) => `**${t.term}**: ${t.def}`).join('\n\n')}`,
    ...LEGAL_DOCS.map((d) => `# ${d.title}\n\nURL: ${SITE.url}/${d.slug}/\n${d.updated ? `Last updated: ${d.updated}\n` : ''}\n${withEmail(d.intro)}\n\n${withEmail(d.body).trim()}`),
  ]
  return `# ${SITE.name}: full text\n\n> ${SITE.tagline}\n\n${docs.join('\n\n---\n\n')}\n`
}

function swap(html: string, re: RegExp, replacement: string): string {
  return re.test(html) ? html.replace(re, replacement) : html
}

function render(template: string, page: Page): string {
  const url = `${SITE.url}${page.path}`
  let out = template
  out = swap(out, /<title>[\s\S]*?<\/title>/, `<title>${esc(page.title)}</title>`)
  out = swap(out, /<meta\s+name="description"[^>]*>/, `<meta name="description" content="${esc(page.description)}" />`)
  out = swap(out, /<link\s+rel="canonical"[^>]*>/, `<link rel="canonical" href="${url}" />`)
  out = swap(out, /<meta\s+property="og:type"[^>]*>/, `<meta property="og:type" content="${page.type ?? 'website'}" />`)
  out = swap(out, /<meta\s+property="og:url"[^>]*>/, `<meta property="og:url" content="${url}" />`)
  out = swap(out, /<meta\s+property="og:title"[^>]*>/, `<meta property="og:title" content="${esc(page.title)}" />`)
  out = swap(out, /<meta\s+property="og:description"[^>]*>/, `<meta property="og:description" content="${esc(page.description)}" />`)
  out = swap(out, /<meta\s+name="twitter:title"[^>]*>/, `<meta name="twitter:title" content="${esc(page.title)}" />`)
  out = swap(out, /<meta\s+name="twitter:description"[^>]*>/, `<meta name="twitter:description" content="${esc(page.description)}" />`)
  out = swap(out, /<meta\s+property="og:image:alt"[^>]*>/, `<meta property="og:image:alt" content="${esc(page.title)}" />`)
  const ld = (page.ld ?? []).map((o) => `<script type="application/ld+json" data-seo-ld="true">${JSON.stringify({ '@context': 'https://schema.org', ...o })}</script>`).join('\n')
  const dates = page.type === 'article' && page.lastmod ? `<meta property="article:published_time" content="${page.published ?? page.lastmod}" />
    <meta property="article:modified_time" content="${page.lastmod}" />
    ` : ''
  if (ld || dates) out = out.replace('</head>', `${dates}${ld}\n  </head>`)
  out = out.replace('<!--prerender-->', `<div class="prerender"><main>${page.html}</main>${page.path === '/' ? badgesBlockHtml() : ''}</div>`)
  return out
}

function write(file: string, content: string) {
  mkdirSync(join(file, '..'), { recursive: true })
  writeFileSync(file, content)
}

const root = process.cwd()
write(join(root, 'public', 'sitemap.xml'), sitemap())
write(join(root, 'public', 'robots.txt'), robots)
write(join(root, 'public', 'llms.txt'), llmsTxt())
write(join(root, 'public', 'llm.txt'), llmsTxt())
write(join(root, 'public', 'llms-full.txt'), llmsFull())

const dist = join(root, 'dist')
if (existsSync(join(dist, 'index.html'))) {
  const template = readFileSync(join(dist, 'index.html'), 'utf8')
  for (const page of pages) {
    const dir = page.path === '/' ? dist : join(dist, page.path)
    write(join(dir, 'index.html'), render(template, page))
  }
  write(join(dist, 'sitemap.xml'), sitemap())
  write(join(dist, 'robots.txt'), robots)
  write(join(dist, 'llms.txt'), llmsTxt())
  write(join(dist, 'llm.txt'), llmsTxt())
  write(join(dist, 'llms-full.txt'), llmsFull())
  // Unknown routes get a real 404 status from the host and this page (the router renders its own 404 view).
  write(join(dist, '404.html'), template.replace(/<meta\s+name="robots"[^>]*>/, '<meta name="robots" content="noindex, nofollow" />').replace(/<title>[\s\S]*?<\/title>/, '<title>Page not found | Forex News</title>').replace(/<link\s+rel="canonical"[^>]*>/, ''))
  write(join(dist, '_redirects'), '/*    /index.html   200\n')
  console.log(`seo-pages: wrote ${pages.length} static pages, sitemap.xml, robots.txt, llms.txt and llms-full.txt to dist/`)
} else {
  console.log(`seo-pages: wrote public/sitemap.xml, robots.txt, llms.txt and llms-full.txt (${pages.length} URLs). Run after "vite build" to emit static pages.`)
}
