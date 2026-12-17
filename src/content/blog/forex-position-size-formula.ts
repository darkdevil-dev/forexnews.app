import type { BlogPost } from './types'

export const post: BlogPost = {
  slug: 'forex-position-size-formula',
  title: 'How to Calculate Forex Position Size (Formula and Worked Examples)',
  seoTitle: 'How to Calculate Forex Position Size (Formula + Examples)',
  description:
    'Use the forex position size formula step by step: risk amount, stop loss in pips, pip value and lot size, with EUR/USD and USD/JPY worked examples.',
  kind: 'How-to',
  tag: 'Position size',
  date: '2026-11-10',
  updated: '2026-12-17T08:00:00Z',
  keywords: ['forex position size formula', 'lot size calculator', 'pip value', 'forex risk per trade', 'position sizing'],
  takeaway: "Forex position size equals the money you risk divided by your stop loss distance times the pip value, so risking a fixed percentage per trade gives you a consistent lot size.",
  shortAnswer:
    'Lot size equals the amount you are willing to risk divided by the stop loss in pips times the pip value per lot. Decide your risk percentage first, place the stop where your trade idea is wrong, then let the formula tell you how many lots to trade.',
  faqs: [
    {
      q: 'What is the forex position size formula?',
      a: 'Position size in lots equals the account risk in money divided by the product of the stop loss in pips and the pip value per lot. Risk in money is the account balance multiplied by your risk percentage.',
    },
    {
      q: 'How much of my account should I risk per trade?',
      a: 'Many traders risk between 0.5 and 2 percent per trade. Smaller percentages keep drawdowns shallow, which matters most while you are learning or testing a strategy. The right number is the one you can accept without changing your plan after a loss.',
    },
    {
      q: 'What is the pip value for EUR/USD?',
      a: 'For a pair where the US dollar is the quote currency, such as EUR/USD, one pip is worth about 10 dollars per standard lot, 1 dollar per mini lot and 0.10 dollars per micro lot.',
    },
    {
      q: 'Why does the position size change when my stop changes?',
      a: 'Because the risk amount stays fixed. A wider stop means each lot can lose more, so you trade fewer lots to keep the same dollar risk. A tighter stop allows more lots for the same risk.',
    },
    {
      q: 'Does leverage change the position size?',
      a: 'Leverage changes the margin needed to open a position, not the risk you should take. Size the trade from your risk percentage and stop distance, then check that you have enough margin.',
    },
  ],
  body: `
Two traders can take the same trade with the same entry, the same stop and the same target, and end the month with very different results. The difference is often position size. One risks a fixed, small slice of the account each time. The other trades whatever lot size feels right and occasionally gets hurt badly.

This guide shows the position size formula, the three inputs you need, and worked examples for EUR/USD and USD/JPY. It ends with a cheat sheet and a list of mistakes to avoid. Everything here is educational, and trading leveraged products can lead to losses that exceed your expectations.

## Why position size matters

Your stop loss tells you how far price can move against you before the idea is wrong. Your position size decides how much that move costs. Without a formula, the cost varies from trade to trade: ten pips of risk on a large position might cost more than fifty pips on a small one.

Sizing by risk makes every trade comparable. If you always risk one percent, a loss is one percent, whether the stop is 15 pips or 80. That consistency keeps drawdowns predictable and lets you judge your strategy on its merits instead of on luck with lot sizes.

## The formula

> **Lot size = (Account balance x Risk %) / (Stop loss in pips x Pip value per lot)**

Break it into three inputs.

1. **Risk amount in money.** Account balance multiplied by the percentage you are willing to lose on this trade.
2. **Stop loss distance in pips.** The distance between your entry and your stop.
3. **Pip value per lot.** How much one pip is worth for one lot of the pair you are trading, in your account currency.

## Step 1: Decide your risk percentage

Pick a percentage before looking at any chart. A common range is 0.5 to 2 percent. If you are new, or testing a strategy, the lower end is wise.

The reason is the arithmetic of drawdowns. Losing 10 percent of an account requires a gain of about 11 percent to get back to even. Losing 50 percent requires a 100 percent gain. Keeping each loss small keeps the recovery climb gentle.

For a 10,000 dollar account, the risk amount at different percentages is:

| Risk % | Risk amount |
| --- | --- |
| 0.5% | 50 dollars |
| 1% | 100 dollars |
| 2% | 200 dollars |

## Step 2: Place the stop where the idea is wrong

Do not pick the stop to fit a lot size. Pick it based on the market. Common methods include placing it beyond a recent swing high or low, beyond a support or resistance zone, or at a multiple of average true range so it scales with volatility. Add a small buffer for the spread, especially around news.

Then measure the distance in pips. For most pairs quoted to four decimals, a pip is 0.0001. For yen pairs, a pip is 0.01. If you enter EUR/USD at 1.0850 with a stop at 1.0825, the stop is 25 pips away.

## Step 3: Find the pip value

Pip value depends on the pair, the lot size and your account currency.

| Lot type | Units | Pip value, USD quote pairs such as EUR/USD |
| --- | --- | --- |
| Standard lot | 100,000 | About 10 dollars |
| Mini lot | 10,000 | About 1 dollar |
| Micro lot | 1,000 | About 0.10 dollars |

For pairs where the dollar is not the quote currency, you convert. USD/JPY, for example, is quoted in yen, so a pip on a standard lot is 1,000 yen. Divide by the current USD/JPY rate to get the dollar value. If USD/JPY is 150, one pip on a standard lot is about 6.67 dollars.

> **Tip:** If your account is not in US dollars, convert the pip value to your account currency. Many brokers show pip value in the trade ticket, which is a good way to check your math.

## Step 4: Put it together

Now plug the inputs into the formula. Here are two worked examples.

### Example 1: EUR/USD

- Account: 10,000 dollars.
- Risk: 1 percent, which is 100 dollars.
- Entry 1.0850, stop 1.0825, so the stop is 25 pips.
- Pip value: about 10 dollars per standard lot.

Lot size = 100 / (25 x 10) = 0.40 lots.

If the stop is hit, you lose about 100 dollars, which is 1 percent. If the stop were 40 pips instead, the size would be 100 / (40 x 10) = 0.25 lots, and the risk would still be 100 dollars.

### Example 2: USD/JPY

- Account: 5,000 dollars.
- Risk: 1 percent, which is 50 dollars.
- Stop: 30 pips.
- USD/JPY rate: 150, so pip value is about 6.67 dollars per standard lot.

Lot size = 50 / (30 x 6.67) = 0.25 lots.

You can see how the pip value changes the answer. If you used 10 dollars per pip by mistake, you would calculate 0.17 lots and take less risk than planned. If you made the opposite mistake on another pair, you would take more.

### Example 3: Same risk, three stop distances

| Stop (pips) | Lots at 1% risk, EUR/USD, 10,000 dollar account |
| --- | --- |
| 15 | 0.67 |
| 25 | 0.40 |
| 50 | 0.20 |

A tighter stop does not make the trade safer. It just allows a bigger size for the same risk, and tight stops are hit more often.

## Round down, not up

Brokers allow certain lot increments, often 0.01 lots. If the formula gives 0.427 lots, trade 0.42 or 0.40. Rounding up quietly increases your risk. Rounding down keeps you inside your limit.

## Check margin and leverage

Leverage determines how much margin the broker requires. It does not change how much you should risk. After calculating the size, confirm that your account can afford the margin without getting close to a margin call. If a position needs most of your account balance as margin, the trade is too large for your account no matter how the formula looks.

## Adjust for costs and slippage

Spreads, commissions and swaps are costs that add to your effective risk. Around news releases, spreads widen and stop orders can fill beyond the stop price. A pragmatic approach is to either reduce the position size a little or widen the stop and recalculate. Our guide on [NFP](/blog/what-is-nonfarm-payrolls-forex/) explains why release days are especially prone to slippage.

## Account for correlation and total risk

Taking five trades at 1 percent each is not the same as taking five independent risks. If the trades are correlated, they can lose together. Long EUR/USD and long GBP/USD, for instance, both bet against the dollar, so a dollar rally can hit both.

Set a cap for total open risk, such as three percent of the account, and count correlated trades as one position when you measure it. The same logic applies to a position and an event: if you are exposed to the dollar, a US data release can hit you in several trades at once.

## Position sizing for other instruments

The principle is the same for gold, indices and crypto, but the contract specifications differ. For gold, check what one pip or one point is worth per lot at your broker, and how many ounces a standard lot represents. For indices, check the value of one point. The pip value part of the formula is the only piece that changes: find the value of a one unit move per lot, then use the same structure.

## A cheat sheet you can keep

1. Choose the risk percentage, for example 1 percent.
2. Multiply by the account balance to get the risk amount.
3. Set the stop where the idea is wrong and measure it in pips.
4. Find the pip value per lot in your account currency.
5. Divide the risk amount by the stop in pips times the pip value.
6. Round down to the nearest lot increment.
7. Check margin and total open risk.
8. Place the trade with the stop already in.

## Common mistakes

- **Choosing the lot size first** and fitting the stop to it.
- **Using the wrong pip value** for yen pairs or cross pairs.
- **Moving the stop wider after entry** without reducing size.
- **Increasing size after a loss** to win it back.
- **Rounding up** the lot size.
- **Ignoring correlation** across open trades.
- **Treating leverage as a target.** The maximum leverage available is not an instruction.

## Let a calculator do the arithmetic

The formula is simple, but doing it by hand before every trade invites errors, especially when time is short. A calculator removes the risk of arithmetic slips. You can try the [position size calculator](/#calculators) on the [Forex News home page](/#calculators): enter your balance, risk percentage and stop loss in pips, and it returns the lot size. The [Forex News app](https://play.google.com/store/apps/details?id=com.forexnews.app) includes this and other calculators for Android, along with the [economic calendar](/blog/how-to-read-forex-economic-calendar/) and [alerts](/blog/set-up-nfp-cpi-fomc-alerts-android/).

Use sizing together with your calendar. Before any high impact release, recalculate your size for a wider stop, or decide to stay out. Our guide to [reading a forex economic calendar](/blog/how-to-read-forex-economic-calendar/) shows how to plan around the events that matter.

## Wrap up

Position sizing turns a stop loss into a known cost. Pick a risk percentage, place the stop where the idea is wrong, find the pip value and divide. Round down, check margin and watch total risk across correlated trades. Do this every time, and your losses become predictable, your drawdowns stay shallow and your results reflect your strategy rather than lucky lot sizes.

Trading carries a high risk of loss. Read the [Risk Disclaimer](/risk-disclaimer/) before you trade, and test your process on a demo account first.

## Try it in the Forex News app

Forex News is a free Android app with a live [economic calendar](/#features), release and price alerts, a [position size calculator](/#calculators), a live [market session map](/#sessions), AI summaries and a trade journal. [Get it on Google Play](https://play.google.com/store/apps/details?id=com.forexnews.app), read what traders say in the [reviews](/#reviews), or [contact us](/contact/) with feedback.

## Sources and further reading

These are the official or primary pages behind the numbers in this guide. Check them for the latest dates and methodology.

- [BIS Triennial Central Bank Survey of FX turnover](https://www.bis.org/publications/triennial-central-bank-survey-foreign-exchange-and-over-the-counter-otc-derivatives-markets-2025): how large and liquid the forex market is.
`,
}
