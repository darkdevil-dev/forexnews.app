import { motion } from 'framer-motion'
import { Bell, BadgeCheck, ChevronDown } from 'lucide-react'

const ROWS = [
  { sym: '$', code: 'USD', event: 'NFP', impact: 'High', dot: 'bg-red-500', tint: 'from-[#2f7bff] to-[#0b5be0]' },
  { sym: '\u20AC', code: 'EUR', event: 'ECB', impact: 'High', dot: 'bg-red-500', tint: 'from-[#1f5fd8] to-[#0a3fa8]' },
  { sym: '\u00A3', code: 'GBP', event: 'GDP', impact: 'Medium', dot: 'bg-orange-400', tint: 'from-[#8a6bff] to-[#4f3fd8]' },
]

/** Hero artwork: a floating app card with two notification pills, matching the ArcHub hero composition. */
export function HeroCard({ className = '' }: { className?: string }) {
  return (
    <div className={`relative mx-auto aspect-[1000/721] w-full max-w-[640px] ${className}`} role="img" aria-label="Forex News app showing the economic calendar with alert notifications">
      {/* card */}
      <div className="absolute bottom-0 left-[19.5%] top-[9%] w-[59%] overflow-hidden rounded-[7%/9%] border border-sky-300/80 bg-[#fbfbfc] shadow-[0_18px_40px_rgba(70,110,200,0.18)]">
        <div className="mx-auto mt-[17%] h-[7%] w-[78%] rounded-full bg-gray-200" />
        <div className="mx-[5%] mt-[7%] flex text-center text-[clamp(7px,1.45vw,11px)] font-bold uppercase tracking-wide">
          <span className="flex-1 border-b-[3px] border-[#1b1b2a] pb-[3%] text-[#1b1b2a]">Calendar</span>
          <span className="flex-1 border-b-[3px] border-gray-200 pb-[3%] text-gray-400">Alerts</span>
        </div>
        <ul className="mx-[5%] mt-[5%] space-y-[4.5%]">
          {ROWS.map((r) => (
            <li key={r.code} className="flex items-center gap-[4%]">
              <span
                className={`grid aspect-square w-[17%] shrink-0 place-items-center rounded-full bg-gradient-to-br ${r.tint} text-[clamp(10px,2.4vw,18px)] font-bold text-white shadow-inner ring-2 ring-white/70`}
              >
                {r.sym}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[clamp(9px,1.9vw,14px)] font-extrabold text-[#0e0e18]">{r.event}</span>
                <span className="mt-[6%] block h-[clamp(5px,1vw,8px)] w-[52%] rounded-full bg-gray-200/80" />
              </span>
              <span className="flex items-center gap-1 text-[clamp(8px,1.7vw,13px)] font-semibold text-gray-500">
                <i className={`size-[clamp(5px,1vw,8px)] rounded-full ${r.dot}`} />
                {r.impact}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-[5%] flex items-center justify-center gap-1 text-[clamp(8px,1.8vw,13px)] font-semibold text-gray-500">
          More events <ChevronDown className="size-[clamp(8px,1.6vw,12px)]" aria-hidden="true" />
        </p>
      </div>

      {/* top-left notification */}
      <motion.div
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="absolute left-[2.5%] top-[3.5%] flex items-center gap-[3%] whitespace-nowrap rounded-[2em] border border-sky-300/80 bg-white/95 px-[3.5%] py-[1.9%] text-[clamp(8px,1.95vw,15px)] shadow-[0_10px_30px_rgba(60,120,230,0.18)]"
      >
        <Bell className="size-[1.9em] text-[#1a6bff]" strokeWidth={2.2} aria-hidden="true" />
        <span className="font-medium text-gray-500">Alert set</span>
        <span className="font-extrabold text-[#0e0e18]">NFP, 15 min before</span>
      </motion.div>

      {/* bottom-right notification */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.7 }}
        className="absolute bottom-[8%] right-[0.5%] flex items-center gap-[3%] whitespace-nowrap rounded-[2em] border border-emerald-300/80 bg-white/95 px-[3.5%] py-[2.3%] text-[clamp(8px,1.95vw,15px)] shadow-[0_10px_30px_rgba(16,185,129,0.2)]"
      >
        <BadgeCheck className="size-[2.2em] text-emerald-500" strokeWidth={2.2} aria-hidden="true" />
        <span className="font-medium text-gray-500">Released</span>
        <span className="font-extrabold text-[#0e0e18]">CPI data is out</span>
      </motion.div>
    </div>
  )
}
