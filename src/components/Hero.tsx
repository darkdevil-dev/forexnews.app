import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { LINKS } from '@/lib/links'
import { HeroCard } from '@/components/HeroCard'
import { StreakCanvas } from '@/components/StreakCanvas'

const FOCUS = [
  'Economic Calendar',
  'Breaking News',
  'Price Alerts',
  'AI Verdicts',
  'Trade Journal',
  'Risk Calculators',
  'Market Sessions',
  'Smarter Trading',
]

function ForexFor() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = window.setInterval(() => setIndex((i) => (i + 1) % FOCUS.length), 2200)
    return () => window.clearInterval(id)
  }, [])

  return (
    <div className="flex h-[58px] items-center gap-[0.65rem] py-[0.35rem]">
      <p className="font-chango flex h-12 flex-none items-center text-[clamp(0.86rem,1.55vw,1.55rem)] font-normal leading-none text-[#1b1b2a]">
        Forex News For
      </p>
      <div className="relative flex h-12 min-w-max flex-none items-center overflow-visible" aria-label="Forex News focus areas">
        <span
          key={FOCUS[index]}
          className="font-chango word-enter flex h-12 items-center whitespace-nowrap text-[clamp(1.15rem,3vw,1.85rem)] leading-none text-[#9b8cff]"
        >
          {FOCUS[index]}
        </span>
      </div>
    </div>
  )
}

function ForexTitle() {
  return (
    <span
      className="relative top-[0.06em] inline-flex shrink-0 items-center gap-[0.12em] leading-none"
      style={{ filter: 'drop-shadow(4px 4px 4px #aaa)' }}
    >
      <svg viewBox="0 0 40 44" className="h-[0.95em] w-auto" aria-hidden="true">
        <defs>
          <linearGradient id="fx-mark" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#182680" />
            <stop offset="0.55" stopColor="#4f326c" />
            <stop offset="1" stopColor="#842d56" />
          </linearGradient>
        </defs>
        <path d="M3 41 C 5 20, 12 4, 20 4 C 28 4, 35 20, 37 41 L 29 41 C 27.5 27, 24 15, 20 15 C 16 15, 12.5 27, 11 41 Z" fill="url(#fx-mark)" />
        <path d="M13 36 L 21 28 L 26 33 L 34 22" fill="none" stroke="#9b8cff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span
        className="font-poppins bg-clip-text font-normal tracking-[-0.03em] text-transparent"
        style={{ backgroundImage: 'linear-gradient(to bottom, #182680 0%, #4f326c 55%, #842d56 100%)' }}
      >
        Forex
      </span>
    </span>
  )
}

export function Hero() {
  return (
    <section className="relative">
      <div className="pointer-events-none absolute inset-0 isolate z-0 overflow-hidden bg-[#fdfdfe]" aria-hidden="true">
        <StreakCanvas className="absolute inset-0 z-[1] block h-full w-full" />
        <div
          className="absolute inset-x-0 bottom-0 z-[2] h-px"
          style={{
            background: 'linear-gradient(90deg, #0000 0%, #d946ef66 20%, #4135719e 50%, #d946ef66 80%, #0000 100%)',
            boxShadow: '0 -1px 18px #d946ef29',
          }}
        />
      </div>

      <div className="relative z-10 flex flex-1 flex-col items-center justify-start px-6 pb-10 pt-6 sm:px-10 sm:pb-20 sm:pt-14">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
          className="relative z-10 mx-auto mb-6 max-w-5xl text-center sm:mb-16 lg:mb-10"
        >
          <h1
            className="font-sora flex flex-nowrap items-baseline justify-center gap-x-[0.16em] whitespace-nowrap text-[clamp(1.7em,6.5vw,2.6rem)] leading-[1.12] tracking-[-0.04em] text-[#111] sm:flex-wrap sm:gap-x-[0.35em] sm:whitespace-normal sm:text-[3.4rem] sm:leading-[1.08] sm:tracking-[-0.03em] md:text-[4rem]"
            style={{ textShadow: '4px 4px 4px #aaa' }}
          >
            <span className="font-merienda">A New Way to Follow</span>
            <ForexTitle />
          </h1>
        </motion.div>

        <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-4 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col items-center text-center lg:items-start lg:text-left"
          >
            <div className="mb-8 hidden w-max max-w-none origin-left md:block">
              <ForexFor />
            </div>

            <h2 className="font-sora mb-4 max-w-2xl text-[1.35rem] font-medium leading-[1.15] tracking-[-0.02em] text-black sm:mb-8 sm:text-[1.8rem] md:text-[2.4rem] lg:mb-10 lg:text-[2.8rem] lg:leading-[1.2]">
              Seamlessly track the Calendar, News, Price Alerts, Calculators and Market Sessions across forex from one unified app :)
            </h2>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.3 }}
              className="-mt-1 mb-0 flex h-[208px] w-full items-center justify-center min-[390px]:h-[300px] md:hidden"
            >
              <HeroCard className="h-full !w-auto max-w-full" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex w-full items-center justify-center pt-2 sm:pt-8 lg:justify-start"
            >
              <div className="flex w-full max-w-[320px] items-center justify-center sm:max-w-[400px] lg:justify-start">
                <a
                  href={LINKS.play}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="primary-btn arc-gradient !mt-0 !min-h-[50px] !text-[15px] transition-all hover:shadow-[0_0.5em_1.5em_-0.5em_#8659e5] hover:brightness-110 sm:!min-h-[60px] sm:!text-[16px]"
                >
                  <span>Get it on Google Play</span>
                </a>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative hidden h-[380px] w-full items-center justify-center lg:flex lg:h-[550px]"
          >
            <HeroCard className="!max-w-none translate-x-[40px] drop-shadow-2xl" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
