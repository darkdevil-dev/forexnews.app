import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

type Session = { name: string; start: number; end: number; color: string }

// Typical UTC hours. Exact times shift with daylight saving.
const SESSIONS: Session[] = [
  { name: 'Sydney', start: 22, end: 7, color: 'bg-[#182680]' },
  { name: 'Tokyo', start: 0, end: 9, color: 'bg-[#4f326c]' },
  { name: 'London', start: 8, end: 17, color: 'bg-[#6f3867]' },
  { name: 'New York', start: 13, end: 22, color: 'bg-[#842d56]' },
]

const isOpen = (s: Session, h: number) => (s.start < s.end ? h >= s.start && h < s.end : h >= s.start || h < s.end)

function segments(s: Session): { left: number; width: number }[] {
  if (s.start < s.end) return [{ left: (s.start / 24) * 100, width: ((s.end - s.start) / 24) * 100 }]
  return [
    { left: (s.start / 24) * 100, width: ((24 - s.start) / 24) * 100 },
    { left: 0, width: (s.end / 24) * 100 },
  ]
}

const utcHour = (d: Date) => d.getUTCHours() + d.getUTCMinutes() / 60

export function Sessions() {
  const [hour, setHour] = useState(() => utcHour(new Date()))

  useEffect(() => {
    const id = setInterval(() => setHour(utcHour(new Date())), 30_000)
    return () => clearInterval(id)
  }, [])

  const hh = String(Math.floor(hour)).padStart(2, '0')
  const mm = String(Math.floor((hour % 1) * 60)).padStart(2, '0')

  return (
    <section id="sessions" className="relative z-10 w-full overflow-hidden bg-transparent px-6 py-16 sm:px-10 lg:py-24">
      <div className="mx-auto w-full max-w-[1240px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto flex max-w-3xl flex-col items-center text-center"
        >
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-[#4f326c]">Market sessions</p>
          <h2 className="font-englebert text-4xl font-medium leading-[1.02] tracking-tight text-[#151723] sm:text-5xl lg:text-6xl">
            Know which markets are open.
          </h2>
          <p className="font-poppins mt-3 text-base text-[#6d5a94] sm:text-lg">
            A 24-hour UTC map of Sydney, Tokyo, London and New York, with the overlaps where volume peaks.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mx-auto mt-10 max-w-5xl rounded-[12px] border border-white/80 bg-white/85 p-5 shadow-[0_14px_36px_rgba(21,23,35,0.06)] sm:p-8"
        >
          <div className="mb-5 flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">Current time (UTC)</p>
            <p className="font-poppins text-xl font-bold tabular-nums text-[#151723]">
              {hh}:{mm}
            </p>
          </div>

          <div className="relative">
            <div className="space-y-3">
              {SESSIONS.map((s) => {
                const open = isOpen(s, hour)
                return (
                  <div key={s.name} className="flex items-center gap-3">
                    <div className="flex w-24 shrink-0 items-center gap-2 text-sm font-semibold text-[#151723] sm:w-28">
                      <span
                        className={`size-2 rounded-full ${open ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]' : 'bg-gray-300'}`}
                        aria-hidden="true"
                      />
                      {s.name}
                    </div>
                    <div className="relative h-8 flex-1 rounded-full bg-[#f1f2f4]">
                      {segments(s).map((seg, i) => (
                        <span
                          key={i}
                          className={`absolute top-0 h-full ${s.color} ${open ? 'opacity-100' : 'opacity-35'} ${
                            seg.left === 0 ? 'rounded-l-full' : ''
                          } ${seg.left + seg.width >= 99.9 ? 'rounded-r-full' : ''} ${s.start < s.end ? 'rounded-full' : ''}`}
                          style={{ left: `${seg.left}%`, width: `${seg.width}%` }}
                        />
                      ))}
                    </div>
                    <span className="hidden w-16 shrink-0 text-right text-xs font-medium tabular-nums text-gray-400 sm:block">
                      {String(s.start).padStart(2, '0')}-{String(s.end).padStart(2, '0')}
                    </span>
                  </div>
                )
              })}
            </div>

            <div className="pointer-events-none absolute inset-y-0 left-24 right-0 sm:left-28 sm:right-[4.75rem]" aria-hidden="true">
              <div className="absolute -inset-y-2 w-0.5 bg-[#9b8cff]" style={{ left: `${(hour / 24) * 100}%` }}>
                <span className="absolute -top-1 left-1/2 size-2.5 -translate-x-1/2 rounded-full bg-[#9b8cff]" />
              </div>
            </div>
          </div>

          <div className="ml-24 mt-3 flex justify-between pr-0 text-[10px] font-medium tabular-nums text-gray-400 sm:ml-28 sm:mr-[4.75rem]">
            {['00', '06', '12', '18', '24'].map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
          <p className="mt-4 text-xs text-gray-400">Session hours are typical UTC windows and shift with daylight saving.</p>
        </motion.div>
      </div>
    </section>
  )
}
