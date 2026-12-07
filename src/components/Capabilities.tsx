import { motion } from 'framer-motion'
import {
  ArrowRight,
  Bell,
  BookOpenText,
  CalendarDays,
  Calculator,
  Clock,
  NotebookPen,
  Sparkles,
  type LucideIcon,
} from 'lucide-react'
import { LINKS } from '@/lib/links'

const PRODUCTS: { title: string; body: string; icon: LucideIcon }[] = [
  {
    title: 'Economic Calendar',
    body: 'Today, tomorrow and this week in your local time zone, with actual, forecast and previous values.',
    icon: CalendarDays,
  },
  {
    title: 'AI Trade Verdict',
    body: 'Bullish, bearish or neutral bias with a confidence score, plus simple summaries of major releases.',
    icon: Sparkles,
  },
  {
    title: 'Price Alerts',
    body: 'Set crosses-above or crosses-below triggers for Gold, EUR/USD, crude oil, Bitcoin and more.',
    icon: Bell,
  },
  {
    title: 'Trade Journal',
    body: 'Log entries, exits and risk, then track win rate, profit factor and net profit or loss.',
    icon: NotebookPen,
  },
  {
    title: 'Trading Calculators',
    body: 'Position size, stop loss and risk-to-reward planning before you enter a trade.',
    icon: Calculator,
  },
  {
    title: 'Forex Dictionary',
    body: 'Clear definitions from pip value and spread to hawkish and dovish policy.',
    icon: BookOpenText,
  },
]

const TICKER = ['NFP', 'CPI', 'FOMC', 'GDP', 'PMI', 'Retail Sales', 'ECB', 'BOE', 'BOJ', 'RBA']

export function Capabilities() {
  return (
    <section
      id="features"
      className="relative isolate overflow-hidden border-t border-[#151723]/10 px-6 pb-12 pt-24 sm:px-10 sm:py-24 lg:py-32"
      aria-labelledby="capabilities-title"
    >
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(circle at 82% 18%, rgba(155,140,255,0.22), transparent 24rem), radial-gradient(circle at 10% 88%, rgba(24,38,128,0.1), transparent 26rem)',
        }}
      />

      <div className="pointer-events-none absolute inset-x-0 top-6 px-6 sm:px-10">
        <div className="mx-auto flex w-full max-w-[1280px] items-center gap-4 overflow-hidden">
          <span className="shrink-0 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[#5b5563]">Tracks</span>
          <div
            className="min-w-0 flex-1 overflow-hidden"
            style={{
              maskImage: 'linear-gradient(to right, transparent, black 7%, black 93%, transparent)',
              WebkitMaskImage: 'linear-gradient(to right, transparent, black 7%, black 93%, transparent)',
            }}
          >
            <span className="sr-only">NFP, CPI, FOMC, GDP, PMI, retail sales and central bank decisions</span>
            <div className="flex w-max motion-reduce:transform-none" style={{ animation: 'live-on-arc 24s linear infinite' }} aria-hidden="true">
              {[0, 1].map((g) => (
                <div key={g} className="flex shrink-0 items-center">
                  {[...TICKER, ...TICKER].map((t, i) => (
                    <span key={i} className="font-sora mr-10 text-sm font-bold tracking-wide text-[#151723]/70 sm:mr-14">
                      {t}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto grid w-full max-w-[1280px] gap-10 lg:grid-cols-12 lg:gap-14">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center justify-between text-center lg:order-2 lg:col-span-4 lg:items-end lg:text-right"
        >
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-[#4f326c]">Forex News features</p>
            <h2
              id="capabilities-title"
              className="font-englebert max-w-md text-4xl font-medium leading-[1.02] tracking-tight text-[#151723] sm:text-5xl lg:text-6xl"
            >
              One calm place to follow the global economy.
            </h2>
          </div>
          <div className="mt-9 flex items-center gap-3 text-sm font-semibold text-[#25253d] lg:mt-14">
            <span className="grid size-10 place-items-center rounded-full bg-white/70 shadow-sm ring-1 ring-[#151723]/10">
              <Clock size={19} className="text-[#4f326c]" aria-hidden="true" />
            </span>
            Shown in your local time zone
          </div>
        </motion.div>

        <div className="grid gap-3 sm:grid-cols-2 lg:order-1 lg:col-span-8 lg:gap-4">
          {PRODUCTS.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.08 }}
            >
              <a
                href={LINKS.play}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[212px] flex-col rounded-[8px] border border-white/80 bg-white/80 p-6 shadow-[0_14px_36px_rgba(21,23,35,0.06)] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-[#9b8cff]/60 hover:shadow-[0_18px_42px_rgba(68,54,139,0.16)] sm:p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="grid size-11 place-items-center rounded-xl bg-[linear-gradient(135deg,#182680,#6f3867,#9b8cff)] text-white shadow-[0_8px_16px_rgba(79,50,108,0.24)]">
                    <p.icon size={20} aria-hidden="true" />
                  </span>
                  <span className="text-xs font-bold tracking-[0.16em] text-[#89879a]">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <h3 className="font-sora mt-7 text-xl font-semibold tracking-[-0.025em] text-[#151723]">{p.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#596072]">{p.body}</p>
                <span className="mt-auto flex items-center gap-2 pt-5 text-sm font-semibold text-[#4f326c]">
                  Get the app
                  <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
