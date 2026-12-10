import type { LandingPage } from './types'

export const page: LandingPage = {
  slug: 'position-size-calculator',
  title: 'Forex Position Size Calculator',
  seoTitle: 'Forex Position Size Calculator: Lot Size From Risk',
  description: 'Free forex position size calculator. Enter your balance, risk percent and stop loss in pips to get the exact lot size, risk amount and units for any trade.',
  eyebrow: 'Free trading tool',
  intro: 'Work out the right lot size before you enter a trade. Enter your account balance, the percent you are willing to risk and your stop loss distance in pips, and the calculator returns your lot size, units and the money at risk.',
  tool: 'position-size',
  keywords: ['forex position size calculator', 'lot size calculator', 'forex risk calculator', 'how to calculate lot size', 'position sizing forex', 'pip value'],
  body: `## How the position size calculator works

A position size calculator turns your risk rule into a number of lots. You decide how much of your account you accept losing if the trade fails, you decide where your stop loss goes, and the calculator finds the trade size that makes those two things match.

The formula is simple:

**Lots = (Account balance x Risk percent) / (Stop loss in pips x Pip value per lot)**

For example, with a 10,000 dollar account, a 1 percent risk and a 25 pip stop on a pair where one pip is worth 10 dollars per standard lot, the money at risk is 100 dollars. Dividing 100 by 25 pips times 10 dollars gives 0.4 lots, which is 40,000 units. If the stop is hit you lose about 100 dollars, which is 1 percent of the account.

## What each input means

- **Account balance:** the equity you trade with, in the same currency as the pip value you enter. Use your current balance, not the starting balance.
- **Risk percent:** the share of the account you accept losing on one trade. Many traders keep it between 0.5 and 2 percent so that a losing streak does not do lasting damage.
- **Stop loss in pips:** the distance between your entry and your stop. Place the stop where your trade idea is proven wrong, then size the trade to fit it. Do not move the stop to make a bigger position fit.
- **Pip value per standard lot:** how much one pip is worth for one standard lot of 100,000 units. For pairs quoted in US dollars, such as EUR/USD, GBP/USD, AUD/USD and NZD/USD, it is 10 dollars. For other pairs it changes with the exchange rate, so check your broker platform and type the value in.

## Why position sizing matters more than entries

Two traders can take the same entry and the same stop and still end up with very different results because of size. A fixed risk percent means a losing trade costs the same small amount whether the stop is 10 pips or 60 pips. A wider stop simply means a smaller position.

Risking a fixed percent also protects you from ruin. Ten losses in a row at 1 percent leave you with about 90 percent of your account. Ten losses at 10 percent leave you with about 35 percent, and getting back from there needs a gain of almost 190 percent.

## Position sizing around news releases

Scheduled releases such as NFP, CPI and central bank decisions can widen spreads and cause slippage, so a stop can fill beyond its price. Many traders cut their normal size or stay out until the first reaction settles. Use the economic calendar in the [Forex News app](/#features) to see which events are coming, and read [how to read a forex economic calendar](/blog/how-to-read-forex-economic-calendar/) before you plan your week.

## Related tools and guides

Pair this tool with the [risk to reward calculator](/risk-reward-calculator/) to check that the reward justifies the risk, and read the full walkthrough in [how to calculate forex position size](/blog/forex-position-size-formula/). The app also includes calculators for position size, stop loss and risk to reward so you can size trades from your phone.

This calculator is an educational estimate. It does not know your broker, your spread or your account currency conversion. Always confirm the lot size in your trading platform and read the [risk disclaimer](/risk-disclaimer/).`,
  faqs: [
    { q: 'How do I calculate position size in forex?', a: 'Multiply your account balance by your risk percent to get the money at risk, then divide it by your stop loss in pips times the pip value per lot. The result is the lot size that loses only your chosen amount if the stop is hit.' },
    { q: 'What is a good risk percent per trade?', a: 'Many traders risk between 0.5 and 2 percent of their account on each trade. The right number depends on your strategy, your win rate and how much drawdown you can tolerate, so treat 1 percent as a starting point and not a rule.' },
    { q: 'How many units are in a lot?', a: 'A standard lot is 100,000 units of the base currency, a mini lot is 10,000 units and a micro lot is 1,000 units. A position of 0.40 lots is 40,000 units.' },
    { q: 'What is the pip value for EUR/USD?', a: 'For one standard lot of EUR/USD the pip value is about 10 US dollars when your account is in dollars. Pairs where the dollar is not the quote currency have a pip value that changes with the exchange rate.' },
    { q: 'Does this calculator work for gold and indices?', a: 'It works if you enter the correct value per point or pip for the instrument from your broker. Contract sizes differ between brokers, so confirm the value in your platform before you rely on the result.' },
  ],
  related: [
    { label: 'Risk to reward calculator', to: '/risk-reward-calculator/' },
    { label: 'Forex market hours and sessions', to: '/forex-market-hours/' },
    { label: 'Forex glossary', to: '/forex-glossary/' },
    { label: 'Position size guide', to: '/blog/forex-position-size-formula/' },
  ],
}
