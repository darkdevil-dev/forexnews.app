import type { LandingPage } from './types'

export const page: LandingPage = {
  slug: 'pip-value-calculator',
  title: 'Forex Pip Value Calculator',
  seoTitle: 'Forex Pip Value Calculator: Value of a Pip Per Lot',
  description: 'Free forex pip value calculator. Find what one pip is worth for any lot size and account currency, with worked examples for EUR/USD, USD/JPY and cross pairs.',
  eyebrow: 'Free forex tool',
  intro: 'Enter your lot size, pip size and account currency to see what one pip is worth in money. Use it before a trade to know what a 10 or 50 pip move will do to your balance.',
  tool: 'pip-value',
  keywords: ['pip value calculator', 'pip calculator', 'forex pip value', 'how much is a pip worth', 'pip value per lot', 'forex calculator', 'EUR/USD pip value', 'USD/JPY pip value'],
  body: `## What is a pip?

A pip is the standard unit used to measure price movement in forex. For most pairs a pip is the fourth decimal place, so a move in EUR/USD from 1.1000 to 1.1001 is one pip. For pairs that include the Japanese yen, a pip is the second decimal place, so USD/JPY moving from 150.00 to 150.01 is one pip. Many brokers also show a fifth decimal place (or third for yen pairs) called a pipette, which is one tenth of a pip.

The pip matters because it is the bridge between price and money. Traders set stop losses and targets in pips, and every position size is really a decision about how much one pip is worth. If you want the formal definition, see the [forex glossary entry for pip](/forex-glossary/#pip).

## The pip value formula

The value of one pip depends on three things: the size of your position, the pip size of the pair, and the currency your account is held in.

**Pip value = position size in units x pip size x conversion rate to your account currency**

A standard lot is 100,000 units, a mini lot is 10,000 units and a micro lot is 1,000 units. The pip size is 0.0001 for most pairs and 0.01 for pairs with the yen as the quote currency. The conversion rate is 1 when your account currency is the same as the quote currency of the pair.

## Worked examples

### EUR/USD with a US dollar account

One standard lot is 100,000 units. The pip size is 0.0001. The quote currency is the US dollar, so no conversion is needed.

100,000 x 0.0001 = **10 US dollars per pip.** A mini lot is 1 dollar per pip and a micro lot is 10 cents per pip.

### USD/JPY with a US dollar account

One standard lot is 100,000 units and the pip size is 0.01, so one pip is 1,000 yen. To convert yen to dollars, divide by the current USD/JPY price. At a price of 150, 1,000 / 150 is about **6.67 US dollars per pip.** When the price rises, a pip is worth slightly less in dollars. When it falls, a pip is worth slightly more.

### EUR/GBP with a US dollar account

For EUR/GBP, one standard lot makes a pip worth 10 British pounds. To find the value in dollars you multiply by the GBP/USD price. If GBP/USD is 1.25, one pip is worth about 12.50 US dollars. This is the case the "neither" option in the calculator handles: enter how much one unit of the quote currency is worth in your account currency.

## Pip value by lot size

The table shows the value of one pip for a pair quoted in your account currency, such as EUR/USD for a US dollar account.

| Lot size | Units | Value of one pip |
| --- | --- | --- |
| 1.00 (standard) | 100,000 | 10.00 |
| 0.50 | 50,000 | 5.00 |
| 0.10 (mini) | 10,000 | 1.00 |
| 0.05 | 5,000 | 0.50 |
| 0.01 (micro) | 1,000 | 0.10 |

## How to use pip value in your trading

Pip value tells you the money at stake on every trade. Two quick uses are worth building into your routine.

1. **Convert a stop loss into money.** If a stop loss is 30 pips and one pip is worth 10 dollars, the trade risks 300 dollars. Check that number against your risk rule before you enter.
2. **Size the position from the risk.** Work backwards: money you are willing to lose divided by (stop loss in pips x pip value per lot) gives the lot size. The [position size calculator](/position-size-calculator/) does this for you.

Pip value also explains why the same lot size feels different on different pairs. A standard lot of USD/JPY moves your balance by a different amount per pip than a standard lot of EUR/USD, and the amount changes as the price changes.

## Common mistakes

- **Using 10 dollars for every pair.** The 10 dollar figure only applies to pairs quoted in US dollars when you hold a US dollar account.
- **Forgetting the pip size for yen pairs.** Using 0.0001 for USD/JPY makes the result 100 times too small.
- **Ignoring price changes.** For pairs where you must convert, the pip value moves with the exchange rate. Recalculate when the price has changed a lot.
- **Mixing pips and points.** Some platforms quote in points, which can be one tenth of a pip. Check what your platform calls a pip before you copy a number across.

## Know the risk before you trade

A pip value calculator tells you what a move is worth. It does not tell you where price is going. Forex trading with leverage carries a high risk of loss, and large releases such as NFP and CPI can move prices by many pips in seconds. Follow the [economic calendar](/economic-calendar/) so you know when those moves are scheduled, and read the [risk disclaimer](/risk-disclaimer/). This page is for education only and is not financial advice.`,
  faqs: [
    { q: 'How much is one pip worth?', a: 'It depends on lot size, the pair and your account currency. For a pair quoted in US dollars such as EUR/USD, one pip is worth 10 dollars per standard lot, 1 dollar per mini lot and 10 cents per micro lot on a US dollar account.' },
    { q: 'How do I calculate pip value for USD/JPY?', a: 'One pip is 0.01. For a standard lot that is 1,000 yen. Divide 1,000 by the current USD/JPY price to get the value in dollars. At a price of 150 it is about 6.67 dollars.' },
    { q: 'What is the pip value of 0.1 lot?', a: 'A 0.1 lot is a mini lot of 10,000 units. On a pair quoted in your account currency, one pip is worth 1 unit of that currency, so 1 dollar for EUR/USD on a US dollar account.' },
    { q: 'Is a pip the same as a point?', a: 'Not always. A pip is usually 0.0001 (0.01 for yen pairs). A point or pipette is often one tenth of a pip. Check how your platform labels price movement.' },
    { q: 'Why does the pip value change?', a: 'When the pair is not quoted in your account currency, the pip value is converted at the current exchange rate, so it moves slightly whenever that rate moves.' },
  ],
  related: [
    { label: 'Position size calculator', to: '/position-size-calculator/' },
    { label: 'Risk to reward calculator', to: '/risk-reward-calculator/' },
    { label: 'Forex glossary', to: '/forex-glossary/' },
    { label: 'Position size formula guide', to: '/blog/forex-position-size-formula/' },
  ],
}
