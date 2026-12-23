import { BADGES, type Badge } from './badges'

/** A directory badge, with the exact link attributes the directory asked for. */
export interface FullBadge extends Badge {
  /** Value for the rel attribute. Defaults to "noopener noreferrer". */
  rel?: string
  /** Natural image size the directory published, used for the raw HTML badge block. */
  width?: number
  height?: number
  /** Extra attributes the directory checks for, such as data-* markers. */
  attrs?: Record<string, string>
  /** Inline style written on the img tag in the raw HTML block. */
  imgStyle?: string
  /** Listing page that is not live yet. Only the homepage links to it, every other page links to `href`. */
  homeHref?: string
}

/**
 * Badges added by hand after the live-site sync (src/content/badges.ts is overwritten by `bun run badges:sync`,
 * so these live in their own file).
 */
export const EXTRA_BADGES: FullBadge[] = [
  { href: 'https://nicklaunches.com/', label: 'Featured on Nick Launches', img: 'https://nicklaunches.com/badges/featured-dark.png', rel: 'noopener', width: 244, height: 56 },
  { href: 'https://uno.directory', label: 'Listed on uno directory' },
  { href: 'https://www.showmysites.com', label: 'ShowMySites Badge', img: 'https://www.showmysites.com/static/backlink/name_logo.webp', rel: 'noopener', width: 200, height: 40 },
  { href: 'https://www.aitoolzdir.com', label: 'AI Toolz Dir' },
  { href: 'https://smollaunch.com', label: 'Featured on Smol Launch', img: 'https://smollaunch.com/badges/featured-dark.svg', rel: 'noopener', width: 250, height: 60 },
  { href: 'https://tools.cafe/p/forexnews-app', label: 'Listed on tools.cafe', img: 'https://tools.cafe/b/light.svg', rel: 'noopener', width: 180, height: 54 },
  { href: 'https://firstlook.tools', label: 'Featured on First Look', img: 'https://firstlook.tools/badge/badge_dark.svg', rel: 'noopener noreferrer', width: 200, height: 54 },
  { href: 'https://aitoolcenter.com/', label: 'AI Tool Center' },
  { href: 'https://aitop10.tools/', label: 'AiTop10 Tools' },
  { href: 'https://launchstag.com', label: 'Featured on Launchstag', img: 'https://launchstag.com/badge-dark.svg', rel: 'noopener', width: 198, height: 62 },
  {
    href: 'https://startupbase.io/products/forex-news?utm_source=startupbase&utm_medium=badge&utm_campaign=launch-badge-dark',
    label: 'Launched on StartupBase',
    img: 'https://statics.startupbase.io/site/badges/launched-on-sb-dark.svg',
    rel: 'noopener noreferrer',
    height: 55,
    imgStyle: 'height:55px;width:auto;',
  },
  {
    href: 'https://launchigniter.com/product/forexnews-app?ref=badge-forexnews-app',
    label: 'Featured on LaunchIgniter',
    img: 'https://launchigniter.com/api/badge/forexnews-app?theme=light',
    rel: 'noopener noreferrer',
    width: 212,
    height: 55,
  },
  {
    href: 'https://www.codehype.ai/product/forexnews-app?utm_source=codehype_badge',
    label: 'Featured on CodeHype',
    img: 'https://www.codehype.ai/badges/forexnews-app.svg?variant=find-us&v=20',
    rel: 'noopener noreferrer',
    width: 180,
    height: 65,
    imgStyle: 'display:inline-block;border:0;width:100%;max-width:180px;height:auto;max-height:65px;',
  },
  {
    href: 'https://agentlocker.ai/agent/forexnews-app',
    label: 'Listed on AgentLocker',
    img: 'https://agentlocker.ai/static/img/badges/agentlocker-badge-dark.png',
    rel: 'noopener',
    imgStyle: 'width: 220px; height: auto;',
  },
  { href: 'https://daniellaunches.com', label: 'Featured on DanielLaunches', img: 'https://daniellaunches.com/badge-dark.svg', rel: 'noopener', width: 220, height: 48 },
  {
    href: 'https://www.findalternate.com/forexnews?ref=badge',
    label: 'Featured on FindAlternate',
    img: 'https://www.findalternate.com/api/badge?theme=light',
    rel: 'noopener noreferrer',
    width: 220,
    height: 54,
  },
  {
    href: 'https://www.indietools.app/products/forexnewsapp',
    label: 'Listed on IndieTools',
    img: 'https://www.indietools.app/badges/listed-on-indietools-light.png',
    rel: 'noopener',
    width: 176,
    height: 56,
  },
  // The badge image URL IndieLaunch gave returns 404, so this is a text link until a working image URL is available.
  { href: 'https://indielaunch.site', label: 'Listed on Indie Launch', rel: 'noopener' },
  {
    href: 'https://prolaunch.net',
    label: 'Pro Launch Featured Badge (light theme)',
    img: 'https://prolaunch.net/images/badges/featured-light.svg',
    attrs: { title: 'Pro Launch Featured Badge' },
    imgStyle: 'width: 240px; height: auto;',
  },
  {
    href: 'https://greateststartups.com/products/forexnews-app',
    label: 'Launched on GreatestStartups',
    img: 'https://greateststartups.com/api/badge/forexnews-app',
    rel: 'noopener',
    width: 220,
    height: 48,
  },
  {
    href: 'https://huzzler.so/products/2Fa4Ccb0Er/forexnews-app?utm_source=huzzler_product_website&utm_medium=badge&utm_campaign=free_listing',
    label: 'Huzzler Embed Badge',
    img: 'https://huzzler.so/assets/images/embeddable-badges/featured-light.png',
    rel: 'noopener noreferrer',
    width: 159,
    height: 55,
  },
  { href: 'https://ideakiln.com', label: 'Featured on Idea Kiln', img: 'https://ideakiln.com/light.svg', rel: 'noopener', width: 200, height: 54 },
  { href: 'https://www.directree.io', label: 'Verified on directree', img: 'https://www.directree.io/badge/directree-badge-lightmode.svg', rel: 'noopener', width: 200, height: 37 },
  { href: 'https://www.listbulb.com/tools/forexnews', label: 'Featured on ListBulb', img: 'https://www.listbulb.com/featured-on-listbulb-light.svg', rel: 'noopener', height: 240 },
  { href: 'https://www.submithunt.com', label: 'Featured on Submit Hunt', img: 'https://www.submithunt.com/badge-light.svg', rel: 'noopener', width: 220, height: 48 },
  { href: 'https://shipstry.com/', label: 'Featured on Shipstry', img: 'https://shipstry.com/badges/featured.svg', rel: 'noopener noreferrer', width: 220, height: 52 },
  { href: 'https://productfame.com/', label: 'Featured on ProductFame', img: 'https://productfame.com/badges/featured-light.svg', rel: 'noopener noreferrer', width: 245, height: 54 },
  { href: 'https://www.quicktoolz.com/products/forexnews', label: 'Featured on QuickToolz', img: 'https://www.quicktoolz.com/badges/featured-light.svg', rel: 'noopener', width: 180, height: 54 },
  { href: 'https://tinylaunch.com', label: 'TinyLaunch Badge', img: 'https://tinylaunch.com/tinylaunch_badge_launching_soon.svg', rel: 'noopener', imgStyle: 'width:202px; height:auto;' },
  { href: 'https://easydofollow.dev/finance/forexnews-app', label: 'Featured on EasyDoFollow', img: 'https://easydofollow.dev/badge/easydofollow-badge-light.svg', rel: 'noopener', width: 188, height: 56 },
  { href: 'https://skylaun.ch/finance/forexnews-app', label: 'Featured on Sky Launch', img: 'https://skylaun.ch/badge/skylaunch-badge-light.svg', rel: 'noopener', width: 188, height: 56 },
  { href: 'https://startupbenchmarks.com/product/forexnews-app', label: 'Listed on Startup Benchmarks', img: 'https://startupbenchmarks.com/assets/images/badge.png', height: 54 },
  { href: 'https://productwing.com/product/forexnews-app', label: 'Listed on Product Wing', img: 'https://productwing.com/assets/images/badge.png', height: 54 },
  { href: 'https://weliketools.com/tool/forexnews-app', label: 'Listed on We Like Tools', img: 'https://weliketools.com/assets/images/badge.png', width: 220, height: 54 },
  { href: 'https://appalist.com/ai/forexnews-app', label: 'Listed on Appa List', img: 'https://appalist.com/assets/images/badge.png', height: 54 },
  { href: 'https://mylaunchstash.com/product/forexnews-app', label: 'Listed on My Launch Stash', img: 'https://mylaunchstash.com/assets/images/badge.png', height: 54 },
  { href: 'https://launchscroll.com/product/forexnews-app', label: 'Listed on Launch Scroll', img: 'https://launchscroll.com/assets/images/badge.png', height: 54 },
  { href: 'https://startupvessel.com/product/forexnews-app', label: 'Listed on Startup Vessel', img: 'https://startupvessel.com/assets/images/badge.png', height: 54 },
  { href: 'https://tooldirs.com', label: 'Featured on ToolDirs', img: 'https://tooldirs.com/badge/badge_dark.svg', rel: 'noopener noreferrer', width: 200, height: 54 },
  {
    href: 'https://launchpadly.co/startup/forexnewsapp?ref=badge',
    label: 'Launchpadly Startup Directory',
    img: 'https://launchpadly.co/embed/badges/startup/forexnewsapp.svg?variant=listed-on',
    rel: 'noopener noreferrer',
    width: 260,
    height: 48,
    attrs: { 'data-launchpadly-badge': 'forexnewsapp', 'data-launchpadly-badge-variant': 'listed-on' },
  },
  {
    href: 'https://frogdr.com/forexnews.app?utm_source=forexnews.app',
    label: 'Monitor your Domain Rating with FrogDR',
    img: 'https://frogdr.com/forexnews.app/badge-white.svg',
    width: 250,
    height: 54,
  },
  { href: 'https://www.seewhatnewai.com/', label: 'Listed on SeeWhatNewAI', img: 'https://www.seewhatnewai.com/badges/listed-light.svg', rel: 'nofollow noopener', width: 224, height: 64, imgStyle: 'max-width:100%;height:auto;' },
]

/** Every badge shown in the footer, synced ones first, then the hand-added ones. */
/**
 * Optional fallback for directory listing pages that return 404 until the directory publishes them: map the listing URL
 * to a safe URL (for example the directory front page) and only the homepage will link to the listing.
 * Left empty on purpose so every badge links to its listing page everywhere.
 */
const PENDING_LISTINGS: Record<string, string> = {}

const withPending = (b: FullBadge): FullBadge => {
  const safe = PENDING_LISTINGS[b.href]
  return safe ? { ...b, href: safe, homeHref: b.href } : b
}

export const ALL_BADGES: FullBadge[] = [...(BADGES as FullBadge[]), ...EXTRA_BADGES].map(withPending)

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/** Plain HTML for one badge, so directory checkers that do not run JavaScript still find the link. */
export function badgeToHtml(b: FullBadge): string {
  const href = b.homeHref ?? b.href
  const extra = Object.entries(b.attrs ?? {})
    .map(([k, v]) => ` ${k}="${esc(v)}"`)
    .join('')
  const size = b.width && b.height ? ` width="${b.width}" height="${b.height}"` : b.height ? ` height="${b.height}"` : ''
  const inner = b.img ? `<img src="${esc(b.img)}" alt="${esc(b.label)}"${size}${b.imgStyle ? ` style="${esc(b.imgStyle)}"` : ''} />` : esc(b.label)
  return `<a href="${esc(href)}" target="_blank" rel="${esc(b.rel ?? 'noopener noreferrer')}"${extra}>${inner}</a>`
}

/** The full static badge block for the raw HTML of every page. */
export function badgesBlockHtml(): string {
  return `<footer class="static-badges"><p>Featured in</p><div>${ALL_BADGES.map(badgeToHtml).join('')}</div></footer>`
}
