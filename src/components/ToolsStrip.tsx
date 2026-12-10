import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const TOOLS = [
  { to: '/economic-calendar/', title: 'Economic calendar', text: 'Key releases, impact levels and alerts for NFP, CPI and central banks.' },
  { to: '/position-size-calculator/', title: 'Position size calculator', text: 'Get the exact lot size from your balance, risk percent and stop loss.' },
  { to: '/risk-reward-calculator/', title: 'Risk to reward calculator', text: 'See your ratio and the win rate you need to break even.' },
  { to: '/forex-market-hours/', title: 'Forex market hours', text: 'A live map of the Sydney, Tokyo, London and New York sessions.' },
  { to: '/forex-glossary/', title: 'Forex glossary', text: 'Plain English definitions of pips, spreads, leverage, hawkish and more.' },
  { to: '/about/', title: 'About Forex News', text: 'What the app does, who it is for and key facts.' },
]

export function ToolsStrip() {
  return (
    <section aria-labelledby="tools-title" className="relative z-10 px-6 py-14 sm:px-10 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#4f326c]">Free forex tools</p>
        <h2 id="tools-title" className="font-englebert mt-3 text-3xl font-medium tracking-tight text-[#151723] sm:text-4xl">Calculators, sessions and references</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TOOLS.map((t) => (
            <li key={t.to}>
              <Link to={t.to} className="group flex h-full flex-col justify-between rounded-[12px] border border-white/80 bg-white/80 p-5 transition-colors hover:border-[#9b8cff]/60">
                <span>
                  <span className="font-sora block text-base font-semibold text-[#151723]">{t.title}</span>
                  <span className="font-poppins mt-1 block text-sm leading-6 text-[#596072]">{t.text}</span>
                </span>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#4f326c]">
                  Open <ArrowRight size={14} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
