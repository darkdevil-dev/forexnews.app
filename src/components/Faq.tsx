import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { FAQS } from '@/content/faqs'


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
