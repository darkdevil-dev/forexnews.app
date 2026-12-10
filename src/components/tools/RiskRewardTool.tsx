import { useState } from 'react'
import { NumberField, ResultCard, ToolShell } from '@/components/tools/ToolBits'

export function RiskRewardTool() {
  const [entry, setEntry] = useState('1.1000')
  const [stop, setStop] = useState('1.0975')
  const [target, setTarget] = useState('1.1050')

  const e = Number(entry)
  const s = Number(stop)
  const t = Number(target)
  const filled = e > 0 && s > 0 && t > 0
  const long = filled && s < e && t > e
  const short = filled && s > e && t < e
  const ok = long || short

  const risk = ok ? Math.abs(e - s) : 0
  const reward = ok ? Math.abs(t - e) : 0
  const ratio = ok && risk > 0 ? reward / risk : 0
  const breakEven = ok && ratio > 0 ? (1 / (1 + ratio)) * 100 : 0

  return (
    <ToolShell title="Check your risk to reward">
      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        <NumberField label="Entry price" value={entry} onChange={setEntry} />
        <NumberField label="Stop loss price" value={stop} onChange={setStop} />
        <NumberField label="Take profit price" value={target} onChange={setTarget} />
      </div>
      <div className="mt-6 grid gap-3 sm:grid-cols-3" aria-live="polite">
        <ResultCard label="Risk to reward" value={ok ? `1 : ${ratio.toFixed(2)}` : '--'} sub={long ? 'Long trade' : short ? 'Short trade' : undefined} />
        <ResultCard label="Break even win rate" value={ok ? `${breakEven.toFixed(1)}%` : '--'} sub="Before spreads and commissions" />
        <ResultCard label="Reward multiple" value={ok ? `${ratio.toFixed(2)}R` : '--'} sub="Reward divided by risk" />
      </div>
      {filled && !ok && (
        <p className="mt-3 text-sm text-[#b42318]">For a long trade the stop must be below the entry and the target above it. For a short trade, reverse them.</p>
      )}
    </ToolShell>
  )
}
