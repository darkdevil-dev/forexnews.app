import type { LandingPage } from './types'

export const page: LandingPage = {
  slug: 'economic-calendar',
  title: 'Forex Economic Calendar for Android',
  seoTitle: 'Forex Economic Calendar: Key Releases and Alerts',
  description: 'A forex economic calendar for Android with actual, forecast and previous values, impact levels, central bank decisions and alerts before NFP, CPI and FOMC.',
  eyebrow: 'Economic calendar',
  intro: 'The Forex News economic calendar shows every market moving release in your local time, with impact levels, filters by country and alerts before the numbers come out. Here is what it covers and which releases matter most for currencies.',
  keywords: ['forex economic calendar', 'economic calendar app', 'forex calendar android', 'NFP CPI FOMC calendar', 'forex news calendar', 'high impact news forex', 'central bank calendar'],
  body: `## What a forex economic calendar shows

An economic calendar lists scheduled data releases and central bank events so you know when the market is likely to move. Each row shows the time, the country and currency, the event name, an impact level and three numbers: the previous reading, the forecast and the actual result once it is published.

Forex News presents this for today, tomorrow and the whole week, converted to your local time zone automatically or to any time zone you choose. You can filter by impact (high, medium or low) and by country, including the US, Euro Area, UK, Japan, China, Canada, Australia, Switzerland and more than 40 others. Actual values are updated when the data is released.

## The releases that move currencies most

| Release | Published by | How often | Why traders watch it |
| --- | --- | --- | --- |
| Nonfarm payrolls | US Bureau of Labor Statistics | Monthly | Jobs growth shapes US rate expectations and the dollar |
| Consumer price index (CPI) | National statistics offices | Monthly | Inflation drives central bank decisions |
| Rate decision | Federal Reserve, ECB, Bank of England, Bank of Japan and others | Several times a year | Sets policy rates and guidance |
| Gross domestic product | National statistics offices | Quarterly | Measures the size and pace of growth |
| Retail sales | National statistics offices | Monthly | Shows consumer demand |
| Purchasing managers index | Survey providers | Monthly | An early read on business conditions |
| Jobless claims | US Department of Labor | Weekly | A fast read on labor market stress |

## How to read the impact levels

High impact events, such as NFP, CPI and rate decisions, are the ones most likely to cause sharp moves and wider spreads. Medium impact events can move a single currency. Low impact events rarely matter on their own. Impact levels are a guide and not a promise, so a low rated number can still move price if it is far from the forecast.

## Alerts before every release

Forex News can set automatic alarms for high or medium impact events in the countries you choose. You receive a notification minutes before the release and another when the actual number is out. You can also add an alarm to a single event, such as NFP or an FOMC decision, and a countdown notification can tell you how long is left until the next high impact release. See [how to set up NFP, CPI and FOMC alerts on Android](/blog/set-up-nfp-cpi-fomc-alerts-android/) for the steps.

## AI summaries in plain language

Open a major release to get a short summary of what the numbers mean, why they matter for currency pairs and how markets reacted to similar events in the past. It is a way to understand a result quickly, not a trading signal.

## Plan your week with the calendar

A simple routine works well. On Sunday, filter to high impact events for the currencies you trade and note the days with the most risk. Each morning, check the day's list and your open positions. Around a release, reduce size or stay flat until the first reaction settles. Read [how to read a forex economic calendar](/blog/how-to-read-forex-economic-calendar/) for the full routine and [what nonfarm payrolls is and how it moves the dollar](/blog/what-is-nonfarm-payrolls-forex/) for the biggest monthly event.

## Get the app

[Get Forex News on Google Play](https://play.google.com/store/apps/details?id=com.forexnews.app) for Android 8.0 and up. Pair the calendar with the [position size calculator](/position-size-calculator/), the [risk to reward calculator](/risk-reward-calculator/) and the [live market hours map](/forex-market-hours/).

Calendar data comes from third party sources and can contain delays or errors, so confirm important numbers with an official source before you trade. This page is not financial advice. See the [risk disclaimer](/risk-disclaimer/).`,
  faqs: [
    { q: 'What is a forex economic calendar?', a: 'It is a schedule of upcoming data releases and central bank events with their time, country, impact level and previous, forecast and actual values. Traders use it to know when volatility is likely.' },
    { q: 'Which economic events move forex the most?', a: 'Nonfarm payrolls, CPI inflation and central bank rate decisions usually cause the biggest moves, followed by GDP, retail sales and purchasing managers index surveys.' },
    { q: 'Does the calendar show my local time?', a: 'Yes. Times are shown in your local time zone automatically, and you can also pick any other time zone.' },
    { q: 'Can I get alerts before news releases?', a: 'Yes. You can set automatic alarms for high or medium impact events in the countries you choose, or add an alarm to a single event such as NFP or an FOMC decision.' },
    { q: 'Is the Forex News calendar free?', a: 'The app is free to download and contains ads, with optional in-app purchases. Prices vary by region.' },
  ],
  related: [
    { label: 'How to read an economic calendar', to: '/blog/how-to-read-forex-economic-calendar/' },
    { label: 'Set up NFP, CPI and FOMC alerts', to: '/blog/set-up-nfp-cpi-fomc-alerts-android/' },
    { label: 'Forex market hours', to: '/forex-market-hours/' },
    { label: 'Forex glossary', to: '/forex-glossary/' },
  ],
}
