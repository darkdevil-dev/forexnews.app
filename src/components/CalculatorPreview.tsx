import { useState } from 'react'
import { motion } from 'framer-motion'
import { LINKS, STATS } from '@/lib/links'

const PIP_VALUE_PER_LOT = 10 // USD per pip per standard lot, USD-quoted pairs such as EUR/USD

function Field({ label, suffix, value, onChange }: { label: string; suffix: string; value: string; onChange: (v: string) => void }) {
  return (
    <label className="relative z-0 flex flex-col justify-between rounded-[12px] border border-gray-200 bg-[#f8f9fa] p-4 md:rounded-[24px] md:p-5 lg:p-6">
      <span className="flex items-center gap-1.5 text-[10px] font-semibold text-gray-500 sm:text-xs lg:gap-2 lg:text-sm">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)] lg:h-2 lg:w-2" /> {label}
      </span>
      <span className="mt-2 flex h-[48px] items-center rounded-full border border-gray-200 bg-white px-4 sm:h-[46px] lg:mt-3 lg:h-[60px] lg:px-6">
        <input
          type="text"
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value.replace(/[^0-9.]/g, ''))}
          className="w-full bg-transparent text-[16px] font-medium tabular-nums text-gray-800 outline-none sm:text-[20px] lg:text-[26px]"
        />
        <span className="ml-2 shrink-0 text-xs font-bold text-gray-400 lg:text-sm">{suffix}</span>
      </span>
    </label>
  )
}

export function CalculatorPreview() {
  const [balance, setBalance] = useState('10000')
  const [risk, setRisk] = useState('1')
  const [stop, setStop] = useState('25')

  const bal = Number(balance)
  const rk = Number(risk)
  const sl = Number(stop)
  const valid = bal > 0 && rk > 0 && sl > 0
  const riskAmount = valid ? (bal * rk) / 100 : 0
  const lots = valid ? riskAmount / (sl * PIP_VALUE_PER_LOT) : 0

  return (
    <section id="calculators" className="relative z-10 flex w-full items-center overflow-hidden bg-transparent pb-16 pt-14 sm:py-24 lg:py-32">
      <div
        className="pointer-events-none absolute bottom-0 right-0 h-[46%] w-[52%]"
        style={{ background: 'radial-gradient(ellipse at 100% 100%, rgba(155,140,255,0.18), transparent 68%)' }}
        aria-hidden="true"
      />
      <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-col items-center gap-5 px-6 sm:px-10 lg:grid lg:grid-cols-2 lg:gap-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="order-1 -mb-2 flex w-full flex-col text-center lg:col-start-1 lg:row-start-1 lg:mb-0 lg:text-left"
        >
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-[#4f326c]">Trading calculators</p>
          <h2 className="font-englebert mx-auto max-w-[22rem] whitespace-normal text-[1.65rem] font-medium leading-[1.08] tracking-tight text-[#111] min-[400px]:text-[1.9rem] sm:max-w-none sm:text-[3rem] lg:mx-0 lg:text-[5.3rem] lg:leading-[1.1]">
            Clear risk. <br className="hidden lg:block" />
            One focused <br className="lg:hidden" />
            <br className="hidden lg:block" />
            trading <br className="hidden lg:block" />
            companion.
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="order-3 mx-auto mt-6 w-full max-w-[420px] sm:max-w-[500px] lg:col-start-1 lg:row-start-2 lg:mx-0 lg:mt-0 lg:max-w-none"
        >
          <div className="flex w-full justify-center gap-4 sm:gap-6 lg:justify-start">
            {[
              { label: 'Rating', value: `${STATS.rating} / 5`, color: 'text-[#6446d5]' },
              { label: 'Downloads', value: STATS.downloads, color: 'text-[#5d5869]' },
            ].map((s) => (
              <div
                key={s.label}
                className="flex flex-1 flex-col items-center rounded-[6px] border border-gray-100 bg-white p-4 shadow-[0_8px_30px_rgba(0,0,0,0.04)] lg:items-start lg:p-8"
              >
                <p className="mb-1 text-center text-[10px] font-semibold uppercase tracking-widest text-gray-400 sm:mb-2 sm:text-xs lg:text-left">{s.label}</p>
                <span className={`font-poppins text-xl font-bold sm:text-3xl ${s.color}`}>{s.value}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="relative z-20 order-2 mx-auto mt-5 flex w-full items-center justify-center sm:mt-10 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:ml-auto lg:mr-0 lg:mt-0"
        >
          <div className="relative z-10 flex w-full flex-col justify-between gap-3 overflow-hidden rounded-[12px] border border-white/50 bg-white/95 p-4 shadow-[0_20px_50px_rgba(0,0,0,0.06)] backdrop-blur-xl sm:p-5 lg:min-h-[650px] lg:p-10">
            <div className="pointer-events-none absolute -left-[20%] top-0 z-0 h-full w-1/2 bg-[linear-gradient(to_bottom,#182680,#1F2271,transparent)] opacity-20 blur-[60px]" />
            <div className="pointer-events-none absolute -right-[20%] top-0 z-0 h-full w-1/2 bg-[linear-gradient(to_bottom,transparent,#6F3867,#842D56)] opacity-20 blur-[60px]" />

            <div className="relative z-10 flex flex-col gap-2">
              <p className="font-sora text-base font-bold text-[#151723] lg:text-lg">Position Size Calculator</p>
              <Field label="Account balance" suffix="USD" value={balance} onChange={setBalance} />
              <div className="grid grid-cols-2 gap-2">
                <Field label="Risk" suffix="%" value={risk} onChange={setRisk} />
                <Field label="Stop loss" suffix="pips" value={stop} onChange={setStop} />
              </div>
              <div className="rounded-[12px] border border-[#9b8cff]/40 bg-[#9b8cff]/10 p-4 md:rounded-[24px] lg:p-6">
                <p className="text-[10px] font-semibold uppercase tracking-widest text-[#4f326c] sm:text-xs">Suggested position size</p>
                <p className="font-poppins mt-1 text-3xl font-bold tabular-nums text-[#151723] lg:text-5xl">
                  {valid ? lots.toFixed(2) : '--'} <span className="text-base font-semibold text-gray-500 lg:text-xl">lots</span>
                </p>
                <p className="mt-2 text-xs text-gray-500">
                  Risking {valid ? `$${riskAmount.toFixed(2)}` : '--'}. Assumes $10 per pip per standard lot (USD-quoted pairs such as EUR/USD).
                </p>
              </div>
            </div>

            <a
              href={LINKS.play}
              target="_blank"
              rel="noopener noreferrer"
              className="arc-gradient-x relative z-10 mx-auto mt-3 flex !min-h-[44px] w-full items-center justify-center rounded-[14px] shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl hover:brightness-110 sm:!min-h-[52px] lg:mt-6 lg:!min-h-[64px] lg:w-[80%] lg:rounded-full"
            >
              <span className="text-[14px] font-semibold tracking-wide text-white sm:text-[15px] lg:text-[17px]">Get All Calculators</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
