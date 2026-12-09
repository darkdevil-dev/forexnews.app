import type { BlogPost } from './types'
import { post as readCalendar } from './how-to-read-forex-economic-calendar'
import { post as alerts } from './set-up-nfp-cpi-fomc-alerts-android'
import { post as nfp } from './what-is-nonfarm-payrolls-forex'
import { post as cpi } from './headline-cpi-vs-core-cpi-forex'
import { post as sizing } from './forex-position-size-formula'
import { post as bestCalendars } from './best-forex-economic-calendar-apps-2027'
import { post as bestNews } from './best-forex-news-apps-2027'
import { post as androidApp } from './best-forex-news-alerts-app-android'

export { readMinutes, wordCount } from './types'
export type { BlogPost, PostKind } from './types'

export const POSTS: BlogPost[] = [androidApp, bestCalendars, bestNews, readCalendar, alerts, nfp, cpi, sizing].sort((a, b) => b.date.localeCompare(a.date))

export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug)
