import { page as positionSize } from './position-size-calculator'
import { page as riskReward } from './risk-reward-calculator'
import { page as marketHours } from './forex-market-hours'
import { page as economicCalendar } from './economic-calendar'
import { page as pipValue } from './pip-value-calculator'
import { page as download } from './download-forex-news-app'
import { page as forexFaq } from './forex-faq'
import { page as about } from './about'
import type { LandingPage } from './types'

export type { LandingPage } from './types'

export const LANDING_PAGES: LandingPage[] = [download, forexFaq, economicCalendar, positionSize, riskReward, pipValue, marketHours, about]

export const getLanding = (slug: string) => LANDING_PAGES.find((p) => p.slug === slug)
