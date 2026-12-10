import type { Faq } from '../blog/types'

export interface LandingPage {
  slug: string
  /** Visible H1. */
  title: string
  /** Browser title, 60 characters or fewer. */
  seoTitle: string
  /** Meta description, 140 to 160 characters. */
  description: string
  eyebrow: string
  intro: string
  /** Interactive widget shown under the intro. */
  tool?: 'position-size' | 'risk-reward' | 'sessions' | 'pip-value'
  keywords: string[]
  /** Markdown body. */
  body: string
  faqs: Faq[]
  /** Internal paths for the "keep going" list. */
  related: { label: string; to: string }[]
}
