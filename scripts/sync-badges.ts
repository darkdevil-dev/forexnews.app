/**
 * Re-fetches the "Featured in" badges from https://forexnews.app and rewrites src/content/badges.ts.
 *
 * Usage: bun run badges:sync
 */
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'

const SOURCE = 'https://forexnews.app/'

const decode = (s: string) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')

const res = await fetch(SOURCE)
if (!res.ok) throw new Error(`Could not fetch ${SOURCE}: HTTP ${res.status}`)
const html = await res.text()

const start = html.indexOf('class="featured-row"')
if (start === -1) throw new Error('No featured badge row found on the page')
const end = html.indexOf('</section>', start)
const block = html.slice(start, end)

const badges: { href: string; label: string; img?: string }[] = []
for (const m of block.matchAll(/<a class="featured-badge" href="([^"]+)" aria-label="([^"]+)">([\s\S]*?)<\/a>/g)) {
  const img = /<img src="([^"]+)"/.exec(m[3])
  badges.push({ href: decode(m[1]), label: decode(m[2]), ...(img ? { img: decode(img[1]) } : {}) })
}
if (badges.length === 0) throw new Error('Badge row was found but no badges could be parsed')

const lines = badges.map((b) => `  { href: ${JSON.stringify(b.href)}, label: ${JSON.stringify(b.label)}${b.img ? `, img: ${JSON.stringify(b.img)}` : ''} },`)
const out = `export interface Badge {\n  href: string\n  label: string\n  img?: string\n}\n\nexport const BADGES: Badge[] = [\n${lines.join('\n')}\n]\n`
writeFileSync(join(process.cwd(), 'src', 'content', 'badges.ts'), out)
console.log(`sync-badges: wrote ${badges.length} badges from ${SOURCE}`)
