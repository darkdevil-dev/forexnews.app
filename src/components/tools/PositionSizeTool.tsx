import { useState } from 'react'
import { NumberField, ResultCard, ToolShell } from '@/components/tools/ToolBits'

const fmt = (n: number, d = 2) => n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d })

export function PositionSizeTool() {
  const [balance, setBalance] = useState('10000')
  const [risk, setRisk] = useState('1')
  const [stop, setStop] = useState('25')
  const [pipValue, setPipValue] = useState('10')

  const b = Number(balance)
  const r = Number(risk)
  const s = Number(stop)
  const pv = Number(pipValue)
  const valid = b > 0 && r > 0 && s > 0 && pv > 0
  const riskAmount = valid ? (b * r) / 100 : 0
  const lots = valid ? riskAmount / (s * pv) : 0

  return (
    <ToolShell title="Calculate your lot size">
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <NumberField label="Account balance" suffix="USD" value={balance} onChange={setBalance} />
        <NumberField label="Risk per trade" suffix="%" value={risk} onChange={setRisk} />
        <NumberField label="Stop loss" suffix="pips" value={stop} onChange={setStop} />
        <NumberField label="Pip value per standard lot" suffix="USD" value={pipValue} onChange={setPipValue} hint="10 for pairs quoted in US dollars, such as EUR/USD. Check your platform for other pairs." />
      </div>
      <div className="mt-6 grid gap-3 sm:grid-cols-3" aria-live="polite">
        <ResultCard label="Lot size" value={valid ? fmt(lots, 2) : '--'} sub="Standard lots" />
        <ResultCard label="Units" value={valid ? fmt(lots * 100000, 0) : '--'} sub="Base currency units" />
        <ResultCard label="Money at risk" value={valid ? `$${fmt(riskAmount)}` : '--'} sub="If the stop loss is hit" />
      </div>
      {!valid && <p className="mt-3 text-sm text-[#89879a]">Enter values above zero in every field to see the result.</p>}
    </ToolShell>
  )
}
