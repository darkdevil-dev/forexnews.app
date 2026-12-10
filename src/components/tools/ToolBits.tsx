import type { ReactNode } from 'react'

export function NumberField({ label, suffix, value, onChange, hint }: { label: string; suffix?: string; value: string; onChange: (v: string) => void; hint?: string }) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-sm font-semibold text-[#25253d]">{label}</span>
      <span className="flex h-12 items-center rounded-full border border-gray-200 bg-white px-4 focus-within:border-[#9b8cff]">
        <input
          type="text"
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value.replace(/[^0-9.]/g, ''))}
          className="w-full bg-transparent text-base font-medium tabular-nums text-gray-800 outline-none"
          aria-label={label}
        />
        {suffix && <span className="ml-2 shrink-0 text-xs font-bold text-gray-400">{suffix}</span>}
      </span>
      {hint && <span className="text-xs text-[#89879a]">{hint}</span>}
    </label>
  )
}

export function ResultCard({ label, value, sub }: { label: string; value: ReactNode; sub?: string }) {
  return (
    <div className="rounded-[12px] border border-[#9b8cff]/30 bg-[#9b8cff]/10 p-4">
      <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#4f326c]">{label}</p>
      <p className="font-sora mt-1 text-2xl font-semibold tabular-nums text-[#151723]">{value}</p>
      {sub && <p className="mt-1 text-xs text-[#596072]">{sub}</p>}
    </div>
  )
}

export function ToolShell({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section aria-label={title} className="mt-8 rounded-[16px] border border-white/80 bg-white/90 p-5 shadow-[0_14px_36px_rgba(21,23,35,0.06)] sm:p-8">
      <h2 className="font-sora text-lg font-semibold tracking-[-0.02em] text-[#151723]">{title}</h2>
      {children}
    </section>
  )
}
