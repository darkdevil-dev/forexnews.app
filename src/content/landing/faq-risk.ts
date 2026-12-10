import type { Faq } from '../blog/types'

export const RISK: Faq[] = [
  {
    q: 'How do I calculate position size in forex?',
    a: 'Divide the money you are willing to lose by the stop loss distance in pips times the pip value per lot. The money at risk is account balance times risk percent. For example, 1% of a 10,000 dollar account is 100 dollars, and with a 25 pip stop at 10 dollars per pip the size is 0.40 lots.',
  },
  {
    q: 'How much should I risk per trade?',
    a: 'Many traders keep risk between 0.5% and 2% of the account on each trade. The smaller the percentage, the more losses in a row you can survive, so the percentage matters more than any single trade. Choose a number you can follow every time.',
  },
  {
    q: 'What is a good risk to reward ratio?',
    a: 'There is no single best ratio. A ratio of 1:2 means you aim to win twice what you risk, so you break even if you win about one trade in three, before costs. Higher ratios need fewer wins but usually win less often, so test the combination with your own results.',
  },
  {
    q: 'What is the break even win rate?',
    a: 'The break even win rate is the share of trades you must win to cover your losses at a given risk to reward ratio. It equals 1 divided by 1 plus the ratio. At 1:1 it is 50%, at 1:2 it is about 33% and at 1:3 it is 25%, before spreads and commissions.',
  },
  {
    q: 'What is drawdown?',
    a: 'Drawdown is the fall in your account from a peak to a later low, shown as a percentage. A larger drawdown needs a larger gain to recover, so a 50% loss needs a 100% gain. Keeping risk per trade small is the main way to limit drawdown.',
  },
  {
    q: 'What is the value of a pip?',
    a: 'On pairs quoted in US dollars, one pip on a standard lot is worth 10 dollars, 1 dollar on a mini lot and 0.10 dollars on a micro lot. On other pairs the value depends on the quote currency and its exchange rate to your account currency, so use a pip value calculator.',
  },
  {
    q: 'Why keep a trade journal?',
    a: 'A journal records your entries, exits, size, reasons and results so you can find patterns in your behavior. Tracking win rate, profit factor and average win and loss shows what really works. Traders who review a journal often find mistakes that charts alone do not show.',
  },
  {
    q: 'What is profit factor?',
    a: 'Profit factor is gross profit divided by gross loss over a set of trades. A value above 1 means the trades made money overall, and below 1 means they lost. It should be read alongside the number of trades, because a few lucky trades can inflate it.',
  },
]
