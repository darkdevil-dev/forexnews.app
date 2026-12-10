import type { LandingPage } from './types'

export const page: LandingPage = {
  slug: 'about',
  title: 'About Forex News',
  seoTitle: 'About Forex News: Economic Calendar App for Android',
  description: 'Forex News is an Android app with a live forex economic calendar, release and price alerts, AI summaries, a trade journal and calculators. Facts and FAQs.',
  eyebrow: 'About',
  intro: 'Forex News is an Android app for traders who plan around scheduled data. This page explains what the app is, what it does, who it is for and what it does not do.',
  keywords: ['about forex news', 'forex news app', 'what is forex news app', 'forex economic calendar android app', 'forex news alerts app'],
  body: `## What is Forex News?

Forex News is a live forex economic calendar and news app for Android. It tracks market moving releases such as NFP, CPI, FOMC and central bank rate decisions and shows the actual, forecast and previous values with impact levels. It adds alerts, AI summaries, a trade journal, trading calculators, a market sessions map and a forex dictionary in one app.

## Key facts

- **Platform:** Android 8.0 and up, available on Google Play.
- **Rating:** 4.6 stars from 301 reviews on Google Play.
- **Downloads:** more than 5,000.
- **Languages:** English, Spanish, French, German, Japanese and Arabic.
- **Themes:** light, dark and a true dark mode for AMOLED screens.
- **Pricing:** free to download with ads, and optional in-app purchases.
- **Developer:** Amanblaze. Updates and news are on [X](https://x.com/BuildByAman). Longer write-ups are on [LinkedIn](https://www.linkedin.com/pulse/how-trade-around-nfp-cpi-fomc-without-staring-your-screen-aman-kumar-js4of) and [Medium](https://medium.com/@0xaman/7-forex-economic-calendars-worth-bookmarking-ce5357b39e2c).
- **Website:** forexnews.app.

## What the app includes

- A [live economic calendar](/economic-calendar/) for today, tomorrow and the week, in your local time zone, filtered by country and impact.
- Automatic alarms for high and medium impact events, alarms for single events and countdown notifications.
- Custom price alerts for pairs, gold, silver, oil and Bitcoin that trigger when a level is crossed.
- Plain language AI summaries and trade verdicts that explain a release and its likely market impact.
- A [market sessions map](/forex-market-hours/) for Sydney, Tokyo, London and New York.
- Trading calculators, including a [position size calculator](/position-size-calculator/) and a [risk to reward calculator](/risk-reward-calculator/).
- A trade journal that tracks entries, exits, size, stop loss, take profit, win rate and profit factor.
- A [forex dictionary](/forex-glossary/) with clear definitions of trading terms.
- A home screen widget that shows the next economic events.

## Who is it for?

Forex, gold and index traders who plan their week around NFP, CPI and central bank days, investors who follow the global economy, and students who want to learn how economic indicators move markets.

## What Forex News is not

Forex News does not execute trades, manage funds or give personal financial advice. Calendar data comes from third party sources and may contain delays or errors. AI summaries and trade verdicts are educational and can be wrong. Trading leveraged products carries a high risk of loss, so read the [risk disclaimer](/risk-disclaimer/) and the [terms of service](/terms/).

## Learn more

Read the [forex guides](/blog/) for how-to articles on the calendar, alerts, NFP, CPI and position sizing. For support, privacy questions or partnerships, use the [contact page](/contact/). Read how data is handled in the [privacy policy](/privacy/).`,
  faqs: [
    { q: 'What is the Forex News app?', a: 'Forex News is an Android app with a live forex economic calendar, release and price alerts, AI summaries, a trade journal, trading calculators and a market sessions map.' },
    { q: 'Is Forex News available on iPhone?', a: 'Forex News is currently available for Android on Google Play. It requires Android 8.0 or newer.' },
    { q: 'Who makes Forex News?', a: 'Forex News is developed by Amanblaze. You can follow updates from the builder on X at BuildByAman.' },
    { q: 'Does Forex News give trading signals or advice?', a: 'No. The app provides information and education only. AI summaries and trade verdicts are not financial advice, and you are responsible for your own trading decisions.' },
    { q: 'Is Forex News free?', a: 'It is free to download and use with ads, and has optional in-app purchases whose prices vary by region.' },
  ],
  related: [
    { label: 'Forex economic calendar', to: '/economic-calendar/' },
    { label: 'Best forex calendar and news alert apps for Android', to: '/blog/best-forex-news-alerts-app-android/' },
    { label: 'Contact Forex News', to: '/contact/' },
    { label: 'Privacy policy', to: '/privacy/' },
  ],
}
