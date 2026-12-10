import type { LandingPage } from './types'

export const page: LandingPage = {
  slug: 'forex-market-hours',
  title: 'Forex Market Hours and Trading Sessions',
  seoTitle: 'Forex Market Hours: Live Trading Sessions Map',
  description: 'Live forex market hours map for the Sydney, Tokyo, London and New York sessions, with overlaps, typical UTC times and the best time to trade each pair.',
  eyebrow: 'Live tool',
  intro: 'See which forex sessions are open right now. The live map below tracks Sydney, Tokyo, London and New York in UTC and marks the current time, so you can spot the overlaps where liquidity is highest.',
  tool: 'sessions',
  keywords: ['forex market hours', 'forex trading sessions', 'forex session times', 'best time to trade forex', 'london new york overlap', 'is the forex market open'],
  body: `## Forex market hours in one table

The forex market runs around the clock from Monday to Friday because trading follows the sun across financial centers. The times below are typical hours in UTC. They shift by an hour when countries change their clocks for daylight saving, so confirm exact times for the week you trade.

| Session | Typical UTC hours | Main currencies |
| --- | --- | --- |
| Sydney | 22:00 to 07:00 | AUD, NZD |
| Tokyo | 00:00 to 09:00 | JPY, AUD |
| London | 08:00 to 17:00 | EUR, GBP, CHF |
| New York | 13:00 to 22:00 | USD, CAD |

## When does the forex market open and close each week?

The week begins when Sydney opens on Sunday evening in New York time and ends when New York closes on Friday afternoon, usually around 5 pm New York time. The market is closed on the weekend, and prices can gap at the Sunday open if news arrived while it was shut.

## Session overlaps and liquidity

Liquidity is the amount of buying and selling available, and it is highest when two large sessions are open together.

- **Tokyo and London:** a short overlap near 08:00 to 09:00 UTC when European traders arrive.
- **London and New York:** the busiest window, around 13:00 to 17:00 UTC. Spreads are usually tight and moves are often the strongest of the day, especially for EUR/USD and GBP/USD.
- **Sydney and Tokyo:** a long Asian overlap from 00:00 to 07:00 UTC, usually calmer except for AUD, NZD and JPY pairs.

## The best time to trade each currency

Trade a currency when its home market is open or when the pair has an overlap. EUR/USD and GBP/USD tend to be most active during the London and New York overlap. USD/JPY and AUD/JPY often move during the Tokyo session and again at the New York open. AUD/USD and NZD/USD can be active in the Sydney and Tokyo hours.

## Sessions and the economic calendar

Scheduled releases are tied to local business hours, so many land at the start of a session. US data such as NFP and CPI is usually released at 8:30 am New York time, which falls inside the London and New York overlap. Plan around the calendar in the [Forex News app](/economic-calendar/), and read [how to read a forex economic calendar](/blog/how-to-read-forex-economic-calendar/) for a weekly routine.

## How to use the live map

The bars show when each session is open in UTC and the marker shows the current time. When two bars share the marker, you are in an overlap. The Forex News app includes the same session map on your phone, with opens, closes and overlaps. Size your trades with the [position size calculator](/position-size-calculator/) before you trade a busy window.

This page is for education only and is not financial advice. See the [risk disclaimer](/risk-disclaimer/).`,
  faqs: [
    { q: 'Is the forex market open 24 hours?', a: 'It is open 24 hours a day from the Sydney open on Sunday evening in New York time to the New York close on Friday afternoon. It is closed on weekends.' },
    { q: 'What is the best time to trade forex?', a: 'Many traders prefer the London and New York overlap, around 13:00 to 17:00 UTC, because liquidity is highest and spreads are usually tight. The best time also depends on the pair you trade.' },
    { q: 'What time does the London session open in UTC?', a: 'London typically opens at 08:00 UTC and closes at 17:00 UTC. In summer time it shifts by an hour in local clock terms, so check the current week.' },
    { q: 'Do forex session times change with daylight saving?', a: 'Yes. Sessions follow local business hours, so they move by an hour when a country changes its clocks. UTC times shift in the weeks between different regions changing their clocks.' },
    { q: 'Is the forex market open on holidays?', a: 'Forex stays open on most holidays but liquidity can be thin and spreads wider when a major center such as the United States or the United Kingdom is closed.' },
  ],
  related: [
    { label: 'Forex economic calendar', to: '/economic-calendar/' },
    { label: 'Position size calculator', to: '/position-size-calculator/' },
    { label: 'Forex glossary', to: '/forex-glossary/' },
    { label: 'How to read an economic calendar', to: '/blog/how-to-read-forex-economic-calendar/' },
  ],
}
