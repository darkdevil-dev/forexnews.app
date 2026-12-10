/**
 * Post-build SEO step. Writes one static HTML file per route (title, description, canonical,
 * Open Graph, Twitter, JSON-LD and crawlable body text) plus sitemap.xml and robots.txt.
 *
 * Usage: bun run scripts/seo-pages.ts   (runs automatically after `bun run build`)
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { badgesBlockHtml } from '../src/content/badge-list'
import { join } from 'node:path'
import { POSTS } from '../src/content/blog'
import { LEGAL_DOCS } from '../src/content/legal'
import { SITE } from '../src/lib/site'

interface Page {
  path: string
  title: string
  description: string
  type?: 'website' | 'article'
  html: string
  lastmod?: string
  priority: string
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

const nav = `<nav><a href="/">Home</a> <a href="/blog/">Blog</a> <a href="/contact/">Contact</a> <a href="/privacy/">Privacy Policy</a> <a href="/terms/">Terms of Service</a> <a href="/risk-disclaimer/">Risk Disclaimer</a></nav>`

const pages: Page[] = [
  {
    path: '/',
    title: 'Forex News: Live Economic Calendar, Alerts and Trading Tools',
    description:
      'Follow NFP, CPI and central bank decisions with a live forex economic calendar, price alerts, AI trade verdicts, a trade journal and risk calculators for Android.',
    priority: '1.0',
    html: `<h1>Forex News: Economic Calendar</h1><p>${esc(SITE.tagline)}</p><p>Follow NFP, CPI and central bank decisions with a live forex economic calendar, price alerts, AI trade verdicts, a trade journal, risk calculators and a market session map.</p><p><a href="${SITE.play}">Get Forex News on Google Play</a></p>${nav}`,
  },
  {
    path: '/blog/',
    title: 'Forex Guides: Economic Calendar, NFP, CPI and Risk | Forex News Blog',
    description: 'Practical forex guides on reading the economic calendar, setting NFP and CPI alerts, understanding nonfarm payrolls and CPI, and calculating position size.',
    priority: '0.8',
    html: `<h1>Get more out of every forex release.</h1><ul>${POSTS.map((p) => `<li><a href="/blog/${p.slug}/">${esc(p.title)}</a><p>${esc(p.description)}</p></li>`).join('')}</ul>${nav}`,
  },
  {
    path: '/contact/',
    title: 'Contact Forex News | Support, Feedback and Partnerships',
    description: 'Contact the Forex News team for help with the Android app, economic calendar data, alerts, privacy requests, feedback or directory partnerships.',
    priority: '0.5',
    html: `<h1>Contact Forex News</h1><p>Email <a href="mailto:${SITE.email}">${SITE.email}</a> for support.</p>${nav}`,
  },
  ...POSTS.map<Page>((p) => ({
    path: `/blog/${p.slug}/`,
    title: p.title.length + 13 <= 60 ? `${p.title} | Forex News` : p.title,
    description: p.description,
    type: 'article',
    lastmod: p.date,
    priority: '0.7',
    html: `<article><h1>${esc(p.title)}</h1><p>${esc(p.description)}</p><p><strong>The short answer:</strong> ${esc(p.shortAnswer)}</p>${markdownToHtml(p.body)}<h2>Frequently asked questions</h2>${p.faqs.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('')}</article>${nav}`,
  })),
  ...LEGAL_DOCS.map<Page>((d) => ({
    path: `/${d.slug}/`,
    title: `${d.title} | Forex News`,
    description: d.description,
    priority: '0.3',
    html: `<article><h1>${esc(d.title)}</h1><p>${esc(d.intro)}</p>${markdownToHtml(d.body)}</article>${nav}`,
  })),
]

const today = new Date().toISOString().slice(0, 10)

function sitemap(): string {
  const urls = pages
    .map((p) => `  <url>\n    <loc>${SITE.url}${p.path}</loc>\n    <lastmod>${p.lastmod ?? today}</lastmod>\n    <priority>${p.priority}</priority>\n  </url>`)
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
    ...POSTS.map((p) => `# ${p.title}\n\nURL: ${SITE.url}/blog/${p.slug}/\nPublished: ${p.date}\nType: ${p.kind}, ${p.tag}\n\nShort answer: ${p.shortAnswer}\n\n${withEmail(p.body).trim()}\n\n## Frequently asked questions\n\n${p.faqs.map((f) => `**${f.q}**\n${f.a}`).join('\n\n')}`),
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
  out = swap(out, /<meta name="description"[^>]*>/, `<meta name="description" content="${esc(page.description)}" />`)
  out = swap(out, /<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${url}" />`)
  out = swap(out, /<meta property="og:type"[^>]*>/, `<meta property="og:type" content="${page.type ?? 'website'}" />`)
  out = swap(out, /<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${url}" />`)
  out = swap(out, /<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${esc(page.title)}" />`)
  out = swap(out, /<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${esc(page.description)}" />`)
  out = swap(out, /<meta name="twitter:title"[^>]*>/, `<meta name="twitter:title" content="${esc(page.title)}" />`)
  out = swap(out, /<meta name="twitter:description"[^>]*>/, `<meta name="twitter:description" content="${esc(page.description)}" />`)
  out = out.replace('<!--prerender-->', `<div class="prerender">${page.html}${badgesBlockHtml()}</div>`)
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
  // Unknown routes fall back to the app shell (the router renders its own 404).
  write(join(dist, '404.html'), template)
  write(join(dist, '_redirects'), '/*    /index.html   200\n')
  console.log(`seo-pages: wrote ${pages.length} static pages, sitemap.xml, robots.txt, llms.txt and llms-full.txt to dist/`)
} else {
  console.log(`seo-pages: wrote public/sitemap.xml, robots.txt, llms.txt and llms-full.txt (${pages.length} URLs). Run after "vite build" to emit static pages.`)
}
