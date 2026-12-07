import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

export const FAQS = [
  {
    q: 'What is Forex News?',
    a: 'Forex News is a live forex calendar and economic news app. It tracks market-moving releases such as NFP, CPI, FOMC and central bank rate decisions, with actual, forecast and previous values.',
  },
  {
    q: 'Which events and countries can I follow?',
    a: 'You can follow today, tomorrow and this week, filtered by impact (high, medium, low) and by country, including the US, Euro Area, UK, Japan, China, Canada, Australia, Switzerland and 40+ more.',
  },
  {
    q: 'How do alerts work?',
    a: 'Set automatic alarms for high or medium impact events in your chosen countries, get a notification minutes before a release and another when the actual number is out, or add an alarm to a single event.',
  },
  {
    q: 'What are price alerts?',
    a: 'Price alerts watch levels on currency pairs, commodities and crypto, such as Gold (XAU/USD), EUR/USD, WTI crude and Bitcoin. Choose crosses above or crosses below and get a push notification.',
  },
  {
    q: 'What does the AI trade verdict do?',
    a: 'It gives a directional bias (bullish, bearish or neutral) with a confidence score, and explains in simple language why a release matters for specific currency pairs. It is analysis, not financial advice.',
  },
  {
    q: 'Which languages and themes are supported?',
    a: 'The app is available in English, Spanish, French, German, Japanese and Arabic, with clean light themes and a true dark mode for AMOLED screens.',
  },
  {
    q: 'Is it free?',
    a: 'You can download it free from Google Play. It contains ads and in-app purchases.',
  },
  {
    q: 'What do I need to run it?',
    a: 'Forex News requires Android 8.0 and up.',
  },
]

export function Faq() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section id="faq" className="relative w-full bg-[#e3e4e4] px-6 py-20 sm:px-10 lg:py-32">
      <div className="mx-auto w-full max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center sm:mb-16"
        >
          <h2 className="font-englebert mb-4 text-[3rem] font-medium leading-none tracking-tight text-gray-900 sm:text-[4rem] lg:text-[4.5rem]">
            Frequently Asked Questions
          </h2>
          <p className="font-poppins mx-auto max-w-2xl text-lg text-gray-500 sm:text-xl">
            Everything you need to know about Forex News.
          </p>
        </motion.div>

        <div className="flex flex-col gap-4">
          {FAQS.map((f, i) => {
            const isOpen = open === i
            return (
              <motion.div
                key={f.q}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
                className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between p-6 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9b8cff] sm:p-8"
                >
                  <span className="font-sora pr-8 text-lg font-semibold text-gray-900 sm:text-xl">{f.q}</span>
                  <ChevronDown
                    size={22}
                    aria-hidden="true"
                    className={`shrink-0 text-gray-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <p className="font-poppins px-6 pb-6 text-base leading-relaxed text-gray-600 sm:px-8 sm:pb-8">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
