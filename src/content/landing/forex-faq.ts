import { APP } from './faq-app'
import { BASICS } from './faq-basics'
import { CALENDAR } from './faq-calendar'
import { RISK } from './faq-risk'
import type { LandingPage } from './types'

export const page: LandingPage = {
  slug: 'forex-faq',
  title: 'Forex Questions Answered: 35 Quick Answers for Traders',
  seoTitle: 'Forex FAQ: 35 Quick Answers for Traders | Forex News',
  description: 'Short, clear answers to common forex questions: pips, lots, spreads, NFP, CPI, FOMC, position size, risk to reward, market sessions and price alerts.',
  eyebrow: 'Forex FAQ',
  intro: 'Short, direct answers to the questions traders ask most about forex basics, the economic calendar, risk and the Forex News app. Each answer is written to stand on its own.',
  keywords: ['forex faq', 'forex questions', 'what is a pip', 'what is NFP', 'what is FOMC', 'forex position size', 'forex trading sessions', 'forex news app android'],
  body: `## How to use this page

The questions below cover forex basics, the economic calendar, risk and position size, and the Forex News app. Every question has a self-contained answer of a few sentences. For deeper explanations, follow the links to the [forex glossary](/forex-glossary/), the [economic calendar page](/economic-calendar/), the [position size calculator](/position-size-calculator/) and the [guides on the blog](/blog/). Trading carries risk, and nothing here is financial advice.

`,
  faqs: [...BASICS, ...CALENDAR, ...RISK, ...APP],
  related: [
    { label: 'Forex glossary', to: '/forex-glossary/' },
    { label: 'Economic calendar', to: '/economic-calendar/' },
    { label: 'Position size calculator', to: '/position-size-calculator/' },
    { label: 'Download the Forex News app', to: '/download-forex-news-app/' },
  ],
}
