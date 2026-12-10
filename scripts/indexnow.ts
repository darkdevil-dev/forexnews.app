/**
 * Tells IndexNow search engines (Bing, Yandex and others) which URLs changed, so new pages are crawled sooner.
 * Reads the URL list from public/sitemap.xml and the key from the 32 character .txt file in public/.
 *
 * Usage: bun run indexnow   (run after a deploy, once the key file is live at https://forexnews.app/<key>.txt)
 */
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const HOST = 'forexnews.app'
const root = process.cwd()

const keyFile = readdirSync(join(root, 'public')).find((f) => /^[0-9a-f]{32}\.txt$/.test(f))
if (!keyFile) throw new Error('No IndexNow key file (32 hex characters, .txt) found in public/')
const key = keyFile.replace('.txt', '')

const sitemap = readFileSync(join(root, 'public', 'sitemap.xml'), 'utf8')
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
if (urlList.length === 0) throw new Error('No URLs found in public/sitemap.xml. Run "bun run seo:pages" first.')

const res = await fetch('https://api.indexnow.org/IndexNow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key, keyLocation: `https://${HOST}/${keyFile}`, urlList }),
})
console.log(`indexnow: submitted ${urlList.length} URLs, HTTP ${res.status} ${res.statusText}`)
if (!res.ok && res.status !== 202) process.exit(1)
