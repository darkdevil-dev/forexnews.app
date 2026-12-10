import { useState } from 'react'
import { NumberField, ResultCard, ToolShell } from '@/components/tools/ToolBits'

type Mode = 'quote' | 'base' | 'cross'

const fmt = (n: number, d = 2) => n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d })

export function PipValueTool() {
  const [lots, setLots] = useState('1')
  const [pipSize, setPipSize] = useState('0.0001')
  const [mode, setMode] = useState<Mode>('quote')
  const [price, setPrice] = useState('150')
  const [rate, setRate] = useState('1')

  const l = Number(lots)
  const ps = Number(pipSize)
  const p = Number(price)
  const r = Number(rate)

  const conversion = mode === 'quote' ? 1 : mode === 'base' ? (p > 0 ? 1 / p : 0) : r
  const valid = l > 0 && ps > 0 && conversion > 0
  const perPip = valid ? l * 100000 * ps * conversion : 0

  return (
    <ToolShell title="Calculate pip value">
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <NumberField label="Position size" suffix="lots" value={lots} onChange={setLots} hint="1 standard lot is 100,000 units. 0.1 is a mini lot and 0.01 is a micro lot." />
        <label className="flex flex-col gap-2">
          <span className="text-sm font-semibold text-[#25253d]">Pip size</span>
          <select value={pipSize} onChange={(e) => setPipSize(e.target.value)} className="h-12 rounded-full border border-gray-200 bg-white px-4 text-base text-gray-800 outline-none focus:border-[#9b8cff]">
            <option value="0.0001">0.0001 (most pairs, such as EUR/USD)</option>
            <option value="0.01">0.01 (pairs with JPY, such as USD/JPY)</option>
          </select>
          <span className="text-xs text-[#89879a]">Check the pip size your broker uses for the pair.</span>
        </label>
        <label className="flex flex-col gap-2 sm:col-span-2">
          <span className="text-sm font-semibold text-[#25253d]">Your account currency compared with the pair</span>
          <select value={mode} onChange={(e) => setMode(e.target.value as Mode)} className="h-12 rounded-full border border-gray-200 bg-white px-4 text-base text-gray-800 outline-none focus:border-[#9b8cff]">
            <option value="quote">Account currency is the quote currency (USD account, EUR/USD)</option>
            <option value="base">Account currency is the base currency (USD account, USD/JPY)</option>
            <option value="cross">Neither (enter a conversion rate)</option>
          </select>
        </label>
        {mode === 'base' && <NumberField label="Current price of the pair" value={price} onChange={setPrice} hint="For USD/JPY enter the live price, for example 150." />}
        {mode === 'cross' && <NumberField label="Quote currency in your account currency" value={rate} onChange={setRate} hint="How much one unit of the quote currency is worth in your account currency." />}
      </div>
      <div className="mt-6 grid gap-3 sm:grid-cols-3" aria-live="polite">
        <ResultCard label="Value of one pip" value={valid ? fmt(perPip, 2) : '--'} sub="In your account currency" />
        <ResultCard label="10 pip move" value={valid ? fmt(perPip * 10, 2) : '--'} sub="Profit or loss" />
        <ResultCard label="50 pip move" value={valid ? fmt(perPip * 50, 2) : '--'} sub="Profit or loss" />
      </div>
    </ToolShell>
  )
}
