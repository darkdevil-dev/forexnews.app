import { motion } from 'framer-motion'
import { STATS } from '@/lib/links'

const ITEMS = [
  { value: `${STATS.rating} / 5`, label: 'Play Store rating', cls: 'border-b border-r border-[#151723]/15 lg:border-0' },
  { value: STATS.reviews, label: 'Reviews', cls: 'border-b border-[#151723]/15 lg:border-0' },
  { value: STATS.downloads, label: 'Downloads', cls: 'border-r border-[#151723]/15 lg:border-0' },
  { value: `${STATS.languages}`, label: 'Languages', cls: '' },
]

export function Stats() {
  return (
    <section className="relative z-10 w-full overflow-hidden bg-transparent py-16 lg:py-24">
      <div
        className="pointer-events-none absolute bottom-0 left-0 h-[48%] w-[52%]"
        style={{ background: 'radial-gradient(ellipse at 0% 100%, rgba(155,140,255,0.18), transparent 68%)' }}
        aria-hidden="true"
      />
      <div className="relative z-10 mx-auto w-full max-w-[1240px] px-6 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto flex max-w-5xl flex-col items-center text-center"
        >
          <p className="font-poppins rounded-full border border-[#151723]/10 bg-white/60 px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#4d356f] sm:text-[10px]">
            Forex News at a glance
          </p>
          <h2 className="font-englebert mt-5 text-[2.7rem] font-medium leading-[0.98] tracking-tight text-gray-900 sm:text-5xl lg:text-[4.2rem]">
            Every release, one clear signal.
          </h2>
          <p className="font-poppins mt-2 text-[1.35rem] font-medium leading-tight text-[#6d5a94] sm:text-2xl lg:text-[2rem]">
            English, Spanish, French, German, Japanese and Arabic.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mx-auto mt-10 grid max-w-5xl grid-cols-2 border-y border-[#151723]/15 sm:mt-14 lg:grid-cols-4 lg:divide-x lg:divide-y-0 lg:divide-[#151723]/15"
        >
          {ITEMS.map((s) => (
            <div key={s.label} className={`flex min-w-0 flex-1 flex-col items-center px-3 py-5 text-center sm:px-5 sm:py-6 ${s.cls}`}>
              <p className="font-poppins text-[1.7rem] font-semibold leading-none tracking-[-0.045em] text-[#151723] tabular-nums sm:text-[2.15rem] lg:text-[2.6rem]">
                {s.value}
              </p>
              <p className="mt-2 text-[10px] font-medium uppercase tracking-[0.12em] text-[#6f6787] sm:text-xs">{s.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
