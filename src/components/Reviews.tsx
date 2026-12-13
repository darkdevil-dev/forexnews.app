import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import { STATS } from '@/lib/links'

const REVIEWS = [
  {
    name: 'Kate McCall',
    date: 'November 23, 2026',
    body: 'Beginner friendly. For those who find it difficult to journal their trades, this app makes it an easy job. Plenty of advantages as an auxiliary help to your trading life.',
  },
  {
    name: 'shivam pratap singh',
    date: 'October 11, 2026',
    body: 'Great app, clean UI and smooth experience.',
  },
  {
    name: 'Nirvana',
    date: 'August 9, 2026',
    body: 'I recommend this application to my fellow traders. It contains ads, a caveat, but I understand they keep it alive. Still a great app!',
  },
]

export function Reviews() {
  return (
    <section id="reviews" className="relative z-10 w-full px-6 py-16 sm:px-10 lg:py-24">
      <div className="mx-auto w-full max-w-[1240px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto flex max-w-3xl flex-col items-center text-center"
        >
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-[#4f326c]">Reviews</p>
          <h2 className="font-englebert text-4xl font-medium leading-[1.02] tracking-tight text-[#151723] sm:text-5xl lg:text-6xl">
            Traders rate it {STATS.rating} on Google Play.
          </h2>
        </motion.div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {REVIEWS.map((r, i) => (
            <motion.figure
              key={r.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="flex flex-col rounded-[8px] border border-white/80 bg-white/80 p-6 shadow-[0_14px_36px_rgba(21,23,35,0.06)]"
            >
              <div className="flex gap-0.5 text-[#9b8cff]" role="img" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} size={16} fill="currentColor" aria-hidden="true" />
                ))}
              </div>
              <blockquote className="font-poppins mt-4 flex-1 text-sm leading-6 text-[#596072]">{r.body}</blockquote>
              <figcaption className="mt-5">
                <p className="font-sora text-sm font-semibold text-[#151723]">{r.name}</p>
                <p className="text-xs text-gray-600">{r.date}</p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}
